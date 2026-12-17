import {
  AlertCircle,
  Bot,
  ExternalLink,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAREERS_BY_ID } from '../data/careers';
import { RIASEC_FAMILIES } from '../data/riasecMeta';
import { SKILL_CHALLENGES } from '../data/skillChallenges';
import {
  ChallengeProgress,
  CoachMessage,
  OrientationResult,
  StudentIdentity,
} from '../types/orientation';

interface CoachScreenProps {
  result: OrientationResult | null;
  identity: StudentIdentity;
  favoriteIds: string[];
  projectCareerIds: string[];
  challengeProgress: Record<string, ChallengeProgress>;
  consentGranted: boolean;
  messages: CoachMessage[];
  onToggleConsent: (granted: boolean) => void;
  onUpdateMessages: (next: CoachMessage[]) => void;
}

const SUGGESTED_QUESTIONS = [
  'Je ne sais pas du tout quoi choisir pour mon avenir, par où commencer ?',
  'Je doute de mes capacités, comment reprendre confiance ?',
  'Quelles études ou diplômes choisir après la 3e ou le Bac ?',
  'Comment fonctionne l’alternance et comment trouver une entreprise ?',
  'Comment décrocher un premier stage quand je n’ai aucune expérience ?',
  'Que faire si je n’obtiens pas mon premier vœu sur Parcoursup ?',
];

interface ServerProviderCapability {
  id: 'gemini' | 'openai' | 'anthropic';
  label: string;
  configured: boolean;
  defaultModel: string;
  models: { id: string; label: string; isDefault?: boolean }[];
}

export function CoachScreen({
  result,
  identity,
  favoriteIds,
  projectCareerIds,
  challengeProgress,
  consentGranted,
  messages,
  onToggleConsent,
  onUpdateMessages,
}: CoachScreenProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [coachConfigured, setCoachConfigured] = useState<boolean | null>(null);
  const [providers, setProviders] = useState<ServerProviderCapability[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<'gemini' | 'openai' | 'anthropic' | ''>('');
  const [selectedModel, setSelectedModel] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            coachConfigured?: boolean;
            providers?: ServerProviderCapability[];
          } | null
        ) => {
          if (cancelled || !data) return;
          if (typeof data.coachConfigured === 'boolean') {
            setCoachConfigured(data.coachConfigured);
          }
          if (Array.isArray(data.providers)) {
            setProviders(data.providers);
            const firstConfigured = data.providers.find((p) => p.configured);
            if (firstConfigured) {
              setSelectedProvider(firstConfigured.id);
              setSelectedModel(firstConfigured.defaultModel);
            }
          }
        }
      )
      .catch(() => {
        // Ignorer si l'endpoint santé est momentanément injoignable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const buildOptInContext = () => {
    if (!consentGranted) return undefined;
    const validatedSkills = SKILL_CHALLENGES.filter(
      (c) => challengeProgress[c.id]?.status === 'valide'
    ).map((c) => c.skillEarned);

    return {
      riasecCode: result?.profile.code,
      topDimensions: result?.profile.topThree.map((f) => RIASEC_FAMILIES[f].name),
      schoolLevel: identity.schoolLevel || undefined,
      favoriteCareers: favoriteIds
        .map((id) => CAREERS_BY_ID[id]?.name)
        .filter((n): n is string => Boolean(n)),
      projectCareers: projectCareerIds
        .map((id) => CAREERS_BY_ID[id]?.name)
        .filter((n): n is string => Boolean(n)),
      validatedSkills,
    };
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: CoachMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    onUpdateMessages(nextHistory);
    setInput('');
    setErrorMsg('');
    setLoading(true);

    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          context: buildOptInContext(),
          provider: selectedProvider || undefined,
          model: selectedModel || undefined,
        }),
      });

      const payload = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !payload.reply) {
        setErrorMsg(
          payload.error ??
            'Le coach IA n’a pas pu répondre pour le moment. Réessaie dans un instant.'
        );
        return;
      }

      const assistantMsg: CoachMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: payload.reply,
        createdAt: new Date().toISOString(),
      };
      onUpdateMessages([...nextHistory, assistantMsg]);
    } catch {
      setErrorMsg(
        'Connexion impossible avec le serveur du coach IA. Vérifie ta connexion ou consulte un conseiller au CIO.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleRetryLast = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser || loading) return;
    setErrorMsg('');
    setLoading(true);
    void fetch('/api/coach', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
        context: buildOptInContext(),
        provider: selectedProvider || undefined,
        model: selectedModel || undefined,
      }),
    })
      .then(async (res) => {
        const data = (await res.json()) as { reply?: string; error?: string };
        if (!res.ok || !data.reply) {
          setErrorMsg(data.error ?? 'Le coach IA reste indisponible pour le moment.');
          return;
        }
        onUpdateMessages([
          ...messages,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
            createdAt: new Date().toISOString(),
          },
        ]);
      })
      .catch(() => {
        setErrorMsg('Impossible de contacter le coach IA.');
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <header className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB] flex items-center gap-1.5">
              <Bot className="w-4 h-4" />
              <span>Module 7 · Mon coach d’orientation IA</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Poser tes questions librement
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Un assistant éducatif pour t’aider à clarifier tes doutes, comparer des formations ou
              préparer un plan B. Il t’encourage sans jamais décider à ta place.
            </p>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onUpdateMessages([]);
                setErrorMsg('');
              }}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 bg-[#F7F8FA] border border-slate-200 rounded-xl cursor-pointer self-start"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Effacer l’échange</span>
            </button>
          )}
        </div>

        {/* Cadre éthique & consentement RGPD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-3.5 text-slate-700 leading-relaxed">
            <strong className="text-slate-900">Important :</strong> cette IA aide à réfléchir mais{' '}
            <strong>ne remplace jamais</strong> un(e) psychologue de l’Éducation nationale (Psy-EN),
            un CIO ou une Mission Locale. En cas de doute important, parle à un adulte de confiance.
          </div>

          <label className="rounded-xl bg-blue-50/70 border border-blue-200 p-3.5 flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={consentGranted}
              onChange={(e) => onToggleConsent(e.target.checked)}
              className="mt-1 rounded border-slate-300 text-[#2563EB]"
            />
            <span className="text-slate-800 leading-relaxed">
              <strong className="inline-flex items-center gap-1 text-[#1D4ED8]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Consentement RGPD :
              </strong>{' '}
              partager mon code RIASEC{result ? ` (${result.profile.code})` : ''}, mes favoris et
              projets pour recevoir des réponses plus adaptées.
            </span>
          </label>
        </div>

        {providers.filter((p) => p.configured).length > 1 && (
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
            <label htmlFor="coach-provider-select" className="font-semibold text-slate-700">
              Fournisseur actif côté serveur :
            </label>
            <select
              id="coach-provider-select"
              value={selectedProvider}
              onChange={(e) => {
                const nextId = e.target.value as 'gemini' | 'openai' | 'anthropic';
                setSelectedProvider(nextId);
                const found = providers.find((p) => p.id === nextId);
                setSelectedModel(found?.defaultModel ?? '');
              }}
              className="min-h-[38px] px-3 py-1.5 bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 font-medium"
            >
              {providers
                .filter((p) => p.configured)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
            </select>

            {selectedProvider && (
              <select
                aria-label="Modèle IA sélectionné"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="min-h-[38px] px-3 py-1.5 bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 font-medium"
              >
                {(providers.find((p) => p.id === selectedProvider)?.models ?? []).map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        {coachConfigured === false && (
          <div className="rounded-xl bg-amber-50/90 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
            <Terminal className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-semibold">
                Coach IA non activé sur ce serveur (aucune clé configurée côté backend)
              </p>
              <p>
                Cet environnement n’autorise pas la saisie de clés API personnelles dans
                l’interface web : les clés sont résolues côté serveur (Gemini, OpenAI ou Anthropic
                via <code className="font-mono font-semibold">.env</code> en local). Toutes les
                autres fonctionnalités de CapAvenir restent utilisables sans aucune clé.
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Questions rapides */}
      <section className="space-y-2.5">
        <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Questions fréquentes à tester en 1 clic :</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => void sendMessage(q)}
              className="min-h-[38px] text-left px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white hover:bg-blue-50 hover:text-[#1D4ED8] border border-slate-200 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </section>

      {/* Fil de discussion */}
      <section
        aria-label="Conversation avec le coach d'orientation"
        className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-4 min-h-[280px] flex flex-col justify-between"
      >
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
          {messages.length === 0 ? (
            <div className="py-10 text-center space-y-2 text-slate-500 text-sm">
              <Bot className="w-8 h-8 mx-auto text-[#2563EB]" />
              <p className="font-semibold text-slate-800">
                Pose ta première question ci-dessous ou clique sur un thème fréquent.
              </p>
              <p className="text-xs max-w-md mx-auto">
                Tu peux demander des idées après la 3e, comment fonctionne Parcoursup, des
                conseils pour l’alternance ou comment rebondir si tu hésites entre deux voies.
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F7F8FA] border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 text-sm bg-[#F7F8FA] border border-slate-200 text-slate-600">
                Le coach réfléchit à ta question…
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950 space-y-2"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p>{errorMsg}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRetryLast}
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-white border border-amber-300 rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Réessayer</span>
                </button>
                <a
                  href="https://www.onisep.fr/mon-orientation-en-ligne"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  <span>Parler gratuitement à un conseiller ONISEP</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="pt-3 border-t border-slate-200 flex gap-2">
          <label htmlFor="coach-input" className="sr-only">
            Ta question pour le coach d’orientation
          </label>
          <input
            id="coach-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose ta question (ex. Que faire après un Bac Pro ou si je doute ?)"
            disabled={loading}
            className="flex-1 min-h-[46px] px-4 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-h-[46px] px-5 py-2 inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 rounded-xl cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Envoyer</span>
          </button>
        </form>
      </section>
    </div>
  );
}
