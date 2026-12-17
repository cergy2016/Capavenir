import {
  Building2,
  Calendar,
  Check,
  ClipboardCopy,
  Compass,
  ExternalLink,
  MessageSquare,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS, CAREERS_BY_ID } from '../data/careers';
import {
  buildCustomQuestionsForCareer,
  FIELD_DISCOVERY_FORMATS,
  PRO_QUESTION_BANK,
} from '../data/professionalEncounters';
import {
  EncounterKind,
  EncounterStatus,
  ProfessionalEncounterEntry,
} from '../types/orientation';

interface ProEncounterScreenProps {
  activeProjectCareerId: string | null;
  selectedProQuestions: string[];
  encounters: ProfessionalEncounterEntry[];
  onToggleProQuestion: (question: string) => void;
  onAddEncounter: (entry: ProfessionalEncounterEntry) => void;
  onUpdateEncounter: (id: string, patch: Partial<ProfessionalEncounterEntry>) => void;
  onDeleteEncounter: (id: string) => void;
}

const KIND_LABELS: Record<EncounterKind, string> = {
  entretien_pro: 'Entretien avec un professionnel',
  immersion: 'Immersion / stage d’observation',
  portes_ouvertes: 'Journée Portes Ouvertes / Salon',
  entreprise: 'Entreprise locale repérée',
};

const STATUS_LABELS: Record<EncounterStatus, string> = {
  a_preparer: 'À préparer',
  planifie: 'Planifié',
  realise: 'Réalisé',
};

export function ProEncounterScreen({
  activeProjectCareerId,
  selectedProQuestions,
  encounters,
  onToggleProQuestion,
  onAddEncounter,
  onUpdateEncounter,
  onDeleteEncounter,
}: ProEncounterScreenProps) {
  const [activeTab, setActiveTab] = useState<'questions' | 'terrain' | 'carnet'>('questions');
  const [careerId, setCareerId] = useState<string>(
    activeProjectCareerId && CAREERS_BY_ID[activeProjectCareerId]
      ? activeProjectCareerId
      : 'infirmier'
  );
  const [copiedFeedback, setCopiedFeedback] = useState(false);

  // Formulaire du carnet de rencontres
  const [kind, setKind] = useState<EncounterKind>('entretien_pro');
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');
  const [takeawayNotes, setTakeawayNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const selectedCareer = CAREERS_BY_ID[careerId] ?? CAREERS[0];
  const customCareerQuestions = useMemo(
    () => buildCustomQuestionsForCareer(selectedCareer),
    [selectedCareer]
  );

  const handleCopyQuestions = async () => {
    const list =
      selectedProQuestions.length > 0 ? selectedProQuestions : customCareerQuestions;
    const text = `Mes questions pour rencontrer un professionnel (${selectedCareer.name}) :\n\n${list
      .map((q, i) => `${i + 1}. ${q}`)
      .join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFeedback(true);
      window.setTimeout(() => setCopiedFeedback(false), 3000);
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
  };

  const handlePrefillFromFormat = (formatId: string, formatTitle: string) => {
    const mappedKind: EncounterKind =
      formatId === 'immersion-pmsmp'
        ? 'immersion'
        : formatId === 'jpo-salons'
        ? 'portes_ouvertes'
        : 'entreprise';
    setKind(mappedKind);
    setTitle(formatTitle);
    setFormError(null);
    setActiveTab('carnet');
  };

  const handleSubmitEncounter = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanOrg = organization.trim();
    if (!cleanTitle || !cleanOrg) {
      setFormError('Indique au moins un titre et le nom de la structure ou du lieu.');
      return;
    }
    setFormError(null);
    onAddEncounter({
      id: `enc-${Date.now()}`,
      kind,
      title: cleanTitle,
      organization: cleanOrg,
      date: date.trim() || 'À fixer',
      questionsPrepared:
        selectedProQuestions.length > 0
          ? [...selectedProQuestions]
          : customCareerQuestions.slice(0, 3),
      takeawayNotes: takeawayNotes.trim(),
      status: date.trim() ? 'planifie' : 'a_preparer',
    });
    setTitle('');
    setOrganization('');
    setDate('');
    setTakeawayNotes('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* En-tête + image */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              La rencontre avec le monde professionnel · Terrain & immersions
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
              Prépare tes questions, trouve une immersion et découvre le terrain
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Rien ne remplace 15 minutes d’échange avec un(e) professionnel(le), une journée portes
              ouvertes ou une immersion d’observation. Prépare ici tes questions sans stress et suis
              tes rencontres réelles.
            </p>

            {/* Résumé chiffré */}
            <div className="flex flex-wrap gap-3 pt-1 text-xs sm:text-sm">
              <span className="px-3.5 py-2 rounded-xl bg-[#F7F8FA] border border-slate-200 font-semibold text-slate-800">
                {selectedProQuestions.length} question{selectedProQuestions.length > 1 ? 's' : ''} sélectionnée{selectedProQuestions.length > 1 ? 's' : ''}
              </span>
              <span className="px-3.5 py-2 rounded-xl bg-[#F7F8FA] border border-slate-200 font-semibold text-slate-800">
                {encounters.length} démarche{encounters.length > 1 ? 's' : ''} dans ton carnet
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
              <img
                src="/assets/aistudio/image_ca9d0521.png"
                alt="Illustration d'un jeune préparant ses questions lors d'un entretien avec un professionnel"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Onglets */}
      <div
        role="tablist"
        aria-label="Outils de rencontre professionnelle"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'questions'}
          onClick={() => setActiveTab('questions')}
          className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
            activeTab === 'questions'
              ? 'bg-[#2563EB] border-[#2563EB] text-white'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>1. Préparer mes questions</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'terrain'}
          onClick={() => setActiveTab('terrain')}
          className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
            activeTab === 'terrain'
              ? 'bg-[#2563EB] border-[#2563EB] text-white'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>2. Immersions, JPO & entreprises</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'carnet'}
          onClick={() => setActiveTab('carnet')}
          className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
            activeTab === 'carnet'
              ? 'bg-[#2563EB] border-[#2563EB] text-white'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>3. Mon carnet de rencontres ({encounters.length})</span>
        </button>
      </div>

      {/* Onglet 1 : Questions à poser */}
      {activeTab === 'questions' && (
        <section className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex-1 max-w-md">
                <label
                  htmlFor="encounter-career-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Métier ciblé pour adapter les questions
                </label>
                <select
                  id="encounter-career-select"
                  value={selectedCareer.id}
                  onChange={(e) => setCareerId(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  {CAREERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.sector})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyQuestions}
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
                >
                  {copiedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-[#059669]" />
                      <span>Questions copiées !</span>
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-4 h-4" />
                      <span>Copier ma liste ({selectedProQuestions.length || 4})</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTitle(`Échange métier : ${selectedCareer.name}`);
                    setActiveTab('carnet');
                  }}
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Préparer un entretien</span>
                </button>
              </div>
            </div>

            {/* Questions sur mesure pour ce métier */}
            <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4 space-y-2.5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Questions adaptées au métier de {selectedCareer.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {customCareerQuestions.map((q) => {
                  const selected = selectedProQuestions.includes(q);
                  return (
                    <button
                      key={q}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onToggleProQuestion(q)}
                      className={`text-left p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${
                        selected
                          ? 'bg-white border-[#2563EB] text-slate-900 font-semibold'
                          : 'bg-white/80 border-blue-200 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {selected && <Check className="w-3 h-3" />}
                      </span>
                      <span>{q}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Banque générale par thème */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PRO_QUESTION_BANK.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 space-y-2.5"
                >
                  <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                    {group.category}
                  </h3>
                  <div className="space-y-2">
                    {group.questions.map((q) => {
                      const selected = selectedProQuestions.includes(q);
                      return (
                        <button
                          key={q}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => onToggleProQuestion(q)}
                          className={`w-full text-left p-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${
                            selected
                              ? 'bg-blue-50 border-[#2563EB] text-slate-900 font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              selected
                                ? 'bg-[#2563EB] border-[#2563EB] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {selected && <Check className="w-3 h-3" />}
                          </span>
                          <span>{q}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Onglet 2 : Immersions, JPO et entreprises locales */}
      {activeTab === 'terrain' && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {FIELD_DISCOVERY_FORMATS.map((format) => (
            <article
              key={format.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#2563EB]">{format.targetAudience}</p>
                <h2 className="font-display text-lg font-bold text-slate-900">{format.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{format.howItWorks}</p>

                <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-3.5 space-y-1.5">
                  <p className="text-xs font-semibold text-slate-500">À faire concrètement :</p>
                  <ul className="list-disc pl-4 text-xs sm:text-sm text-slate-700 space-y-1">
                    {format.checklist.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <a
                  href={format.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                >
                  <span>{format.officialLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handlePrefillFromFormat(format.id, format.title)}
                  className="min-h-[40px] w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter à mon carnet</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Onglet 3 : Mon carnet de rencontres */}
      {activeTab === 'carnet' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Formulaire d'ajout */}
          <form
            onSubmit={handleSubmitEncounter}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 self-start"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ajouter une rencontre ou immersion
            </h2>

            <div>
              <label
                htmlFor="enc-kind"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Type de démarche
              </label>
              <select
                id="enc-kind"
                value={kind}
                onChange={(e) => setKind(e.target.value as EncounterKind)}
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900"
              >
                {(Object.keys(KIND_LABELS) as EncounterKind[]).map((k) => (
                  <option key={k} value={k}>
                    {KIND_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enc-title"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Titre de la rencontre ou visite
              </label>
              <input
                id="enc-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex : Échange 15 min avec une infirmière"
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="enc-org"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Entreprise, établissement ou personne
              </label>
              <input
                id="enc-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Ex : Garage Durand / IUT de Lyon / Cabinet médical"
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="enc-date"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Date prévue (optionnelle)
              </label>
              <input
                id="enc-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="enc-notes"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Notes préparatoires ou premières impressions
              </label>
              <textarea
                id="enc-notes"
                rows={3}
                value={takeawayNotes}
                onChange={(e) => setTakeawayNotes(e.target.value)}
                placeholder="Ex : Poser mes 3 questions sur les horaires et l’alternance..."
                className="w-full px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            {formError && (
              <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Enregistrer dans mon carnet</span>
            </button>
          </form>

          {/* Liste des rencontres */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Mes rencontres, JPO & entreprises suivies ({encounters.length})
            </h2>

            {encounters.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
                <Building2 className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="font-display text-base font-bold text-slate-900">
                  Aucune rencontre encore enregistrée
                </p>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Ajoute un entretien à préparer, une Journée Portes Ouvertes repérée ou une
                  entreprise locale trouvée sur La Bonne Alternance.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {encounters.map((entry) => (
                  <article
                    key={entry.id}
                    data-testid="encounter-card"
                    className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#2563EB]">
                          {KIND_LABELS[entry.kind]}
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          {entry.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-2">
                          <span className="font-medium text-slate-800">{entry.organization}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{entry.date}</span>
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Statut pour ${entry.title}`}
                          value={entry.status}
                          onChange={(e) =>
                            onUpdateEncounter(entry.id, {
                              status: e.target.value as EncounterStatus,
                            })
                          }
                          className="min-h-[38px] px-2.5 py-1 text-xs font-semibold bg-[#F7F8FA] border border-slate-200 rounded-lg text-slate-800"
                        >
                          {(Object.keys(STATUS_LABELS) as EncounterStatus[]).map((st) => (
                            <option key={st} value={st}>
                              {STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => onDeleteEncounter(entry.id)}
                          aria-label={`Supprimer ${entry.title}`}
                          className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {entry.questionsPrepared.length > 0 && (
                      <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-3 space-y-1">
                        <p className="text-xs font-semibold text-slate-500">
                          Questions préparées :
                        </p>
                        <ul className="list-disc pl-4 text-xs text-slate-700 space-y-0.5">
                          {entry.questionsPrepared.slice(0, 4).map((q, idx) => (
                            <li key={idx}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor={`takeaway-${entry.id}`}
                        className="block text-xs font-semibold text-slate-600 mb-1"
                      >
                        Ce que j’ai appris ou retenu :
                      </label>
                      <input
                        id={`takeaway-${entry.id}`}
                        type="text"
                        value={entry.takeawayNotes}
                        onChange={(e) =>
                          onUpdateEncounter(entry.id, { takeawayNotes: e.target.value })
                        }
                        placeholder="Note ici les réponses importantes ou ton ressenti..."
                        className="w-full min-h-[38px] px-3 py-1.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-900"
                      />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
