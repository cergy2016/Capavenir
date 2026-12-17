import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Compass,
  GitBranch,
  GraduationCap,
  Route,
  Search,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS, CAREERS_BY_ID } from '../data/careers';
import { simulateCareerHypotheses, STARTING_SITUATIONS } from '../logic/careerSimulator';
import { OrientationResult, StartingSituationId } from '../types/orientation';

interface CareerSimulatorScreenProps {
  result: OrientationResult | null;
  initialCareerId?: string | null;
  initialSituation?: StartingSituationId;
  testedHypothesisCareerIds: string[];
  projectCareerIds: string[];
  onRecordHypothesis: (careerId: string) => void;
  onBuildCareerPathway: (careerId: string) => void;
  onOpenFormationsForCareer: (careerId: string) => void;
}

const FEATURED_EXAMPLES = [
  'infirmier',
  'developpeur-web',
  'electricien',
  'analyste-cybersecurite',
  'patissier-chocolatier',
  'monteur-video',
  'sapeur-pompier',
  'coach-sportif',
];

export function CareerSimulatorScreen({
  result,
  initialCareerId,
  initialSituation,
  testedHypothesisCareerIds,
  projectCareerIds,
  onRecordHypothesis,
  onBuildCareerPathway,
  onOpenFormationsForCareer,
}: CareerSimulatorScreenProps) {
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    () =>
      (initialCareerId && CAREERS_BY_ID[initialCareerId] ? initialCareerId : null) ??
      testedHypothesisCareerIds[0] ??
      'infirmier'
  );
  const [situation, setSituation] = useState<StartingSituationId>(initialSituation ?? 'lycee_gt');
  const [modePreference, setModePreference] = useState<'indifferent' | 'alternance' | 'initial'>(
    'indifferent'
  );
  const [simSearch, setSimSearch] = useState('');
  const [simStudyFilter, setSimStudyFilter] = useState<'all' | 'court' | 'intermediaire' | 'long'>('all');

  const selectedCareer = CAREERS_BY_ID[selectedCareerId] ?? CAREERS[0];

  const filteredCareers = useMemo(() => {
    const q = simSearch.trim().toLowerCase();
    return CAREERS.filter((c) => {
      if (simStudyFilter !== 'all' && c.studyLevel !== simStudyFilter) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q) ||
        c.shortTagline.toLowerCase().includes(q) ||
        c.formationsFrance.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [simSearch, simStudyFilter]);

  const selectOptions = useMemo(() => {
    if (filteredCareers.some((c) => c.id === selectedCareer.id)) {
      return filteredCareers;
    }
    return [selectedCareer, ...filteredCareers];
  }, [filteredCareers, selectedCareer]);

  const simulation = useMemo(
    () => simulateCareerHypotheses(selectedCareer, situation, modePreference, result),
    [selectedCareer, situation, modePreference, result]
  );

  const topRecommendedIds = useMemo(() => {
    if (!result) return new Set<string>();
    return new Set(result.recommendations.slice(0, 10).map((m) => m.career.id));
  }, [result]);

  const isHypothesisSaved = testedHypothesisCareerIds.includes(selectedCareer.id);
  const isInProject = projectCareerIds.includes(selectedCareer.id);

  const handleSelectCareer = (careerId: string) => {
    setSelectedCareerId(careerId);
    onRecordHypothesis(careerId);
  };

  const handleRandomCareer = () => {
    const pool = (filteredCareers.length > 1 ? filteredCareers : CAREERS).filter(
      (c) => c.id !== selectedCareer.id
    );
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    handleSelectCareer(pick.id);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* En-tête + image d'illustration */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Simulateur d’hypothèses · Libre d’explorer sans étiquette
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
              Et si je choisissais ce métier ?
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Choisis librement n’importe quel métier — même en dehors de tes résultats RIASEC —
              puis compare les voies d’accès en France selon ta situation actuelle, la durée,
              l’alternance et les passerelles de secours.
            </p>

            {/* Guardrail anti-enfermement */}
            <div className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
              <strong className="text-[#1D4ED8]">Ton cap reste ouvert :</strong> le questionnaire
              RIASEC mesure tes envies du moment, jamais ton potentiel. Tu as le droit de tester des
              hypothèses inattendues, de comparer et de changer d’avis.
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-square max-w-[320px] mx-auto w-full rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
              <img
                src="/assets/aistudio/image_b1839a72.png"
                alt="Illustration du tableau de comparaison des parcours possibles selon le métier choisi"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sélecteur de métier, situation et rythme */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              1. Choisis un métier à tester
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">
                {testedHypothesisCareerIds.length > 0
                  ? `${testedHypothesisCareerIds.length} hypothèse${testedHypothesisCareerIds.length > 1 ? 's' : ''} testée${testedHypothesisCareerIds.length > 1 ? 's' : ''} · ${CAREERS.length} métiers`
                  : `${CAREERS.length} métiers disponibles`}
              </span>
              <button
                type="button"
                onClick={handleRandomCareer}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Surprends-moi (métier au hasard)</span>
              </button>
            </div>
          </div>

          {/* Exemples rapides */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-1">Exemples rapides :</span>
            {FEATURED_EXAMPLES.map((id) => {
              const c = CAREERS_BY_ID[id];
              if (!c) return null;
              const active = selectedCareer.id === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectCareer(id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] border-[#2563EB] text-white font-semibold'
                      : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>

          {/* Filtres rapides + menu complet des métiers */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
            <div className="md:col-span-6 relative">
              <label htmlFor="sim-career-search" className="sr-only">
                Filtrer les métiers par mot-clé ou diplôme
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="sim-career-search"
                type="search"
                value={simSearch}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setSimSearch(nextVal);
                  const q = nextVal.trim().toLowerCase();
                  if (q) {
                    const firstMatch = CAREERS.find(
                      (c) =>
                        (simStudyFilter === 'all' || c.studyLevel === simStudyFilter) &&
                        (c.name.toLowerCase().includes(q) ||
                          c.sector.toLowerCase().includes(q) ||
                          c.shortTagline.toLowerCase().includes(q))
                    );
                    if (firstMatch) {
                      setSelectedCareerId(firstMatch.id);
                    }
                  }
                }}
                placeholder="Rechercher un métier (ex. cybersécurité, pâtissier, pompier, sport…)"
                className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>

            <div className="md:col-span-6 flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all' as const, label: `Tous (${CAREERS.length})` },
                { id: 'court' as const, label: 'CAP / Bac Pro' },
                { id: 'intermediaire' as const, label: 'Bac +2/+3' },
                { id: 'long' as const, label: 'Bac +5 et +' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  aria-pressed={simStudyFilter === lvl.id}
                  onClick={() => setSimStudyFilter(lvl.id)}
                  className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                    simStudyFilter === lvl.id
                      ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                      : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div>
              <label
                htmlFor="sim-career-select"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Ou choisis parmi les {filteredCareers.length} métiers affichés (sur {CAREERS.length})
              </label>
              <select
                id="sim-career-select"
                value={selectedCareer.id}
                onChange={(e) => handleSelectCareer(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {selectOptions.map((career) => {
                  const isInTop = topRecommendedIds.has(career.id);
                  const suffix = result
                    ? isInTop
                      ? ' · Proche de ton profil'
                      : ' · Hors top RIASEC (à tester !)'
                    : ` · ${career.studyLevelLabel}`;
                  return (
                    <option key={career.id} value={career.id}>
                      {career.name} — {career.sector}
                      {suffix}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="sim-situation-select"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                2. Ta situation aujourd’hui
              </label>
              <select
                id="sim-situation-select"
                value={situation}
                onChange={(e) => setSituation(e.target.value as StartingSituationId)}
                className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-300 rounded-xl text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                {STARTING_SITUATIONS.map((sit) => (
                  <option key={sit.id} value={sit.id}>
                    {sit.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">
                {STARTING_SITUATIONS.find((s) => s.id === situation)?.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Préférence de rythme */}
        <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-700 mr-1">
              3. Rythme souhaité :
            </span>
            {[
              { id: 'indifferent' as const, label: 'Comparer toutes les voies' },
              { id: 'alternance' as const, label: 'Privilégier l’alternance' },
              { id: 'initial' as const, label: 'Formation initiale (école / fac)' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                aria-pressed={modePreference === mode.id}
                onClick={() => setModePreference(mode.id)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                  modePreference === mode.id
                    ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                    : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onRecordHypothesis(selectedCareer.id)}
            className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isHypothesisSaved
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
            }`}
          >
            {isHypothesisSaved ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span>Hypothèse enregistrée</span>
              </>
            ) : (
              <>
                <BookmarkCheck className="w-4 h-4 text-[#2563EB]" />
                <span>Enregistrer cette hypothèse</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Fiche synthétique du métier simulé + note anti-enfermement */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#2563EB]">
              {selectedCareer.sector} · Code RIASEC {selectedCareer.riasecCodes.join('-')} ·{' '}
              {selectedCareer.salaryRange.label}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Si je choisis : {selectedCareer.name}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{selectedCareer.shortTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onBuildCareerPathway(selectedCareer.id)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Route className="w-4 h-4" />
              <span>
                {isInProject ? 'Voir dans Mon projet' : 'Ajouter à Mon projet d’avenir'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onOpenFormationsForCareer(selectedCareer.id)}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Visualiser en 5 étapes</span>
            </button>
          </div>
        </div>

        {/* Message contextuel sur l'ouverture hors RIASEC */}
        <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 px-4 py-3 text-sm text-slate-700 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
          <p className="leading-relaxed">{simulation.outsideRiasecNote}</p>
        </div>

        {/* Comparatif visuel des chemins d'accès */}
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-[#2563EB]" />
            <span>Chemins comparés pour y accéder ({simulation.options.length} options)</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {simulation.options.map((option) => (
              <article
                key={option.id}
                data-testid="simulation-option-card"
                className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-slate-900 min-w-0">
                      {option.label}
                    </h4>
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-[#1D4ED8] sm:whitespace-nowrap max-w-full">
                      {option.duration}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Conditions d’accès</p>
                      <p className="text-slate-800 leading-relaxed">{option.accessCondition}</p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-slate-500">Formations en France</p>
                      <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                        {option.formations.map((f, idx) => (
                          <li key={idx}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-slate-500">
                        Alternance & financement
                      </p>
                      <p className="text-slate-700 leading-relaxed">{option.alternanceAndPay}</p>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-slate-500">
                        Alternatives & passerelles possibles
                      </p>
                      <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                        {option.alternatives.map((alt, idx) => (
                          <li key={idx}>{alt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-blue-50/80 border border-blue-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800">
                  <strong className="text-[#1D4ED8]">Premier petit pas dès cette semaine :</strong>{' '}
                  {option.firstConcreteStep}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Historique des hypothèses testées */}
        {testedHypothesisCareerIds.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Tes hypothèses déjà explorées ({testedHypothesisCareerIds.length})</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {testedHypothesisCareerIds.map((id) => {
                const c = CAREERS_BY_ID[id];
                if (!c) return null;
                const active = selectedCareer.id === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedCareerId(id)}
                    className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                      active
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-[#F7F8FA] border-slate-200 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <span>{c.name}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
