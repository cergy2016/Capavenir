import { Award, CheckCircle2, Clock, FlaskConical, Lock, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS_BY_ID } from '../data/careers';
import { SKILL_CHALLENGES } from '../data/skillChallenges';
import { canValidateChallenge } from '../logic/actionPlan';
import { ChallengeProgress, SkillDomain } from '../types/orientation';

interface SkillsLabScreenProps {
  challengeProgress: Record<string, ChallengeProgress>;
  onUpdateChallengeProgress: (challengeId: string, next: ChallengeProgress) => void;
  onBuildPathwayForCareer: (careerId: string) => void;
}

const DOMAINS: ('all' | SkillDomain)[] = [
  'all',
  'Informatique',
  'Design',
  'Mécanique',
  'Commerce',
  'Santé',
  'Environnement',
  'Enseignement',
];

function createEmptyProgress(criteriaLength: number): ChallengeProgress {
  return {
    status: 'non_commence',
    reflectionText: '',
    checkedCriteria: Array.from({ length: criteriaLength }, () => false),
  };
}

export function SkillsLabScreen({
  challengeProgress,
  onUpdateChallengeProgress,
  onBuildPathwayForCareer,
}: SkillsLabScreenProps) {
  const [selectedDomain, setSelectedDomain] = useState<'all' | SkillDomain>('all');
  const [validationErrorById, setValidationErrorById] = useState<Record<string, string>>({});

  const visibleChallenges = useMemo(() => {
    if (selectedDomain === 'all') return SKILL_CHALLENGES;
    return SKILL_CHALLENGES.filter((c) => c.domain === selectedDomain);
  }, [selectedDomain]);

  const validatedChallenges = useMemo(
    () => SKILL_CHALLENGES.filter((c) => challengeProgress[c.id]?.status === 'valide'),
    [challengeProgress]
  );

  const handleToggleCriterion = (challengeId: string, index: number, total: number) => {
    const current = challengeProgress[challengeId] ?? createEmptyProgress(total);
    const nextCriteria = Array.from({ length: total }, (_, idx) =>
      idx === index ? !current.checkedCriteria[idx] : Boolean(current.checkedCriteria[idx])
    );
    setValidationErrorById((prev) => ({ ...prev, [challengeId]: '' }));
    onUpdateChallengeProgress(challengeId, {
      ...current,
      status: current.status === 'valide' ? 'valide' : 'en_cours',
      checkedCriteria: nextCriteria,
    });
  };

  const handleReflectionChange = (challengeId: string, text: string, total: number) => {
    const current = challengeProgress[challengeId] ?? createEmptyProgress(total);
    setValidationErrorById((prev) => ({ ...prev, [challengeId]: '' }));
    onUpdateChallengeProgress(challengeId, {
      ...current,
      status: current.status === 'valide' ? 'valide' : 'en_cours',
      reflectionText: text,
    });
  };

  const handleValidate = (challengeId: string) => {
    const challenge = SKILL_CHALLENGES.find((c) => c.id === challengeId);
    if (!challenge) return;
    const current =
      challengeProgress[challengeId] ?? createEmptyProgress(challenge.selfEvaluationQuestions.length);

    const check = canValidateChallenge(challenge, current);
    if (!check.valid) {
      setValidationErrorById((prev) => ({
        ...prev,
        [challengeId]: check.reason ?? 'Complète toutes les étapes de preuve avant de valider.',
      }));
      return;
    }

    setValidationErrorById((prev) => ({ ...prev, [challengeId]: '' }));
    onUpdateChallengeProgress(challengeId, {
      ...current,
      status: 'valide',
      validatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB] flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4" />
            <span>Module 5 · Mon laboratoire de compétences</span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Découvrir les métiers par la pratique
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Réalise de vrais mini-défis de 25 à 45 minutes chez toi avec du matériel simple. Une
            compétence ne se valide qu’après ton exercice réel et ton retour d’expérience.
          </p>
        </div>

        <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 min-w-[240px] space-y-1.5">
          <p className="text-xs font-semibold text-slate-500">Progression pratique</p>
          <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
            {validatedChallenges.length} / {SKILL_CHALLENGES.length} défis validés
          </p>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#059669] rounded-full transition-[width] duration-300"
              style={{
                width: `${Math.round((validatedChallenges.length / SKILL_CHALLENGES.length) * 100)}%`,
              }}
            />
          </div>
        </div>
      </header>

      {/* Compétences acquises */}
      {validatedChallenges.length > 0 && (
        <section className="bg-emerald-50/70 rounded-2xl border border-emerald-200 p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-emerald-950 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#059669]" />
            <span>Compétences validées par tes réalisations</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {validatedChallenges.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
              >
                <p className="text-xs font-semibold text-[#059669]">{c.domain}</p>
                <p className="font-semibold text-slate-900">{c.skillEarned}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filtres par domaine */}
      <div className="flex flex-wrap gap-2">
        {DOMAINS.map((domain) => (
          <button
            key={domain}
            type="button"
            aria-pressed={selectedDomain === domain}
            onClick={() => setSelectedDomain(domain)}
            className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl border cursor-pointer ${
              selectedDomain === domain
                ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {domain === 'all' ? 'Tous les domaines (7)' : domain}
          </button>
        ))}
      </div>

      {/* Cartes des défis */}
      <div className="space-y-6">
        {visibleChallenges.map((challenge) => {
          const progress =
            challengeProgress[challenge.id] ??
            createEmptyProgress(challenge.selfEvaluationQuestions.length);
          const isValidated = progress.status === 'valide';
          const error = validationErrorById[challenge.id];

          return (
            <article
              key={challenge.id}
              className={`bg-white rounded-2xl border p-6 sm:p-7 space-y-5 ${
                isValidated ? 'border-emerald-300' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-[#2563EB]">{challenge.domain}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {challenge.durationLabel}
                    </span>
                    <span>Compétence : {challenge.skillEarned}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {challenge.title}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{challenge.objective}</p>
                </div>

                <div className="shrink-0">
                  {isValidated ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-emerald-900 bg-emerald-100 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                      <span>Compétence validée</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl">
                      <Lock className="w-3.5 h-3.5" />
                      <span>
                        {progress.status === 'en_cours' ? 'Défi en cours' : 'À réaliser'}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed bg-[#F7F8FA] rounded-xl p-3.5">
                    <strong className="text-slate-900">Pourquoi c’est utile :</strong>{' '}
                    {challenge.explanation}
                  </p>

                  <div className="space-y-2">
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Étapes à réaliser concrètement
                    </h3>
                    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                      {challenge.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="rounded-xl border border-slate-200 p-3.5 space-y-1">
                      <p className="font-semibold text-slate-900">Matériel simple requis</p>
                      <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                        {challenge.materials.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-3.5 space-y-1">
                      <p className="font-semibold text-slate-900">Résultat attendu</p>
                      <p className="text-slate-600 leading-relaxed">{challenge.expectedResult}</p>
                    </div>
                  </div>
                </div>

                {/* Zone de validation / preuve obligatoire */}
                <div className="lg:col-span-5 rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 sm:p-5 space-y-4">
                  <h3 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#2563EB]" />
                    <span>Validation après réalisation</span>
                  </h3>

                  <div className="space-y-2">
                    {challenge.selfEvaluationQuestions.map((q, idx) => (
                      <label
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={Boolean(progress.checkedCriteria[idx])}
                          onChange={() =>
                            handleToggleCriterion(
                              challenge.id,
                              idx,
                              challenge.selfEvaluationQuestions.length
                            )
                          }
                          className="mt-1 rounded border-slate-300 text-[#2563EB]"
                        />
                        <span>{q}</span>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label
                      htmlFor={`reflection-${challenge.id}`}
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Ce que j’ai réalisé ou appris (min. 15 caractères)
                    </label>
                    <textarea
                      id={`reflection-${challenge.id}`}
                      rows={3}
                      value={progress.reflectionText}
                      onChange={(e) =>
                        handleReflectionChange(
                          challenge.id,
                          e.target.value,
                          challenge.selfEvaluationQuestions.length
                        )
                      }
                      placeholder="Ex. J’ai fait l’exercice, j’ai trouvé telle étape facile ou difficile…"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => handleValidate(challenge.id)}
                    className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                      isValidated
                        ? 'bg-[#059669] text-white hover:bg-emerald-700'
                        : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isValidated ? 'Compétence validée (mettre à jour)' : 'Valider ma compétence'}
                    </span>
                  </button>

                  {challenge.relatedCareerIds.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 space-y-1.5">
                      <p className="text-[11px] font-semibold text-slate-500">
                        Métiers liés à ce défi :
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {challenge.relatedCareerIds.slice(0, 3).map((cid) => {
                          const c = CAREERS_BY_ID[cid];
                          if (!c) return null;
                          return (
                            <button
                              key={cid}
                              type="button"
                              onClick={() => onBuildPathwayForCareer(cid)}
                              className="px-2.5 py-1 text-xs font-medium text-[#1D4ED8] bg-white hover:bg-blue-50 border border-slate-200 rounded-lg cursor-pointer"
                            >
                              {c.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
