import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Globe,
  GraduationCap,
  Route,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS, CAREERS_BY_ID } from '../data/careers';
import { buildCareerTrainingTracks, FORMATION_PATHWAYS } from '../data/formations';
import { OFFICIAL_RESOURCES } from '../data/officialResources';
import { Career, FormationPathwayId, OfficialResource } from '../types/orientation';

interface FormationsExplorerScreenProps {
  initialTab?: 'pathways' | 'visualizer' | 'resources';
  selectedCareerId?: string | null;
  favoriteFormationIds: FormationPathwayId[];
  onToggleFavoriteFormation: (id: FormationPathwayId) => void;
  onBuildPathwayForCareer: (careerId: string) => void;
}

export function FormationsExplorerScreen({
  initialTab = 'pathways',
  selectedCareerId,
  favoriteFormationIds,
  onToggleFavoriteFormation,
  onBuildPathwayForCareer,
}: FormationsExplorerScreenProps) {
  const [activeTab, setActiveTab] = useState<'pathways' | 'visualizer' | 'resources'>(initialTab);
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [alternanceOnly, setAlternanceOnly] = useState(false);
  const [careerId, setCareerId] = useState<string>(
    selectedCareerId && CAREERS_BY_ID[selectedCareerId] ? selectedCareerId : CAREERS[0].id
  );
  const [selectedPaceIndex, setSelectedPaceIndex] = useState<number>(0);
  const [resourceCategory, setResourceCategory] = useState<'all' | OfficialResource['category']>('all');

  const filteredPathways = useMemo(() => {
    return FORMATION_PATHWAYS.filter((p) => {
      if (alternanceOnly) {
        const lower = p.alternanceInfo.toLowerCase();
        const friendly =
          lower.includes('apprentissage') ||
          lower.includes('alternance') ||
          lower.includes('réalisable') ||
          lower.includes('fréquemment') ||
          lower.includes('possible');
        if (!friendly || p.id === 'bac_gt') return false;
      }
      if (levelFilter === 'court') {
        return p.id === 'cap' || p.id === 'bac_pro' || p.id === 'apprentissage';
      }
      if (levelFilter === 'bac_sup_court') {
        return p.id === 'bac_gt' || p.id === 'bts' || p.id === 'but' || p.id === 'licence_pro';
      }
      if (levelFilter === 'long') {
        return p.id === 'licence' || p.id === 'master' || p.id === 'ecole_specialisee';
      }
      if (levelFilter === 'reconversion') {
        return p.id === 'reconversion' || p.id === 'apprentissage';
      }
      return true;
    });
  }, [levelFilter, alternanceOnly]);

  const activeCareer: Career = CAREERS_BY_ID[careerId] ?? CAREERS[0];
  const trainingTracks = useMemo(() => buildCareerTrainingTracks(activeCareer), [activeCareer]);
  const currentTrack = trainingTracks[selectedPaceIndex] ?? trainingTracks[0];

  const filteredResources = useMemo(() => {
    if (resourceCategory === 'all') return OFFICIAL_RESOURCES;
    return OFFICIAL_RESOURCES.filter((r) => r.category === resourceCategory);
  }, [resourceCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
          Système éducatif français & portails publics
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
          Formations et ressources officielles
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Comprends les 11 grandes voies d’études en France, visualise ton itinéraire vers un métier
          et accède directement aux sites publics fiables.
        </p>
      </header>

      {/* Sous-navigation par onglets */}
      <div
        role="tablist"
        aria-label="Sections formations et ressources"
        className="flex flex-wrap gap-2 bg-white border border-slate-200 rounded-2xl p-2"
      >
        {[
          { id: 'pathways' as const, label: 'Les 11 voies de formation' },
          { id: 'visualizer' as const, label: 'Visualiser un parcours métier' },
          { id: 'resources' as const, label: 'Ressources officielles en France (10)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[42px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#2563EB] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ONGLET 1 : Les 11 voies françaises */}
      {activeTab === 'pathways' && (
        <section className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center gap-2.5">
            {[
              { id: 'all', label: 'Toutes les voies (11)' },
              { id: 'court', label: 'CAP · Bac Pro · Apprentissage' },
              { id: 'bac_sup_court', label: 'Bac · BTS · BUT · Licence Pro' },
              { id: 'long', label: 'Licence · Master · Écoles' },
              { id: 'reconversion', label: 'Reconversion & Pro' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={levelFilter === f.id}
                onClick={() => setLevelFilter(f.id)}
                className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl border cursor-pointer ${
                  levelFilter === f.id
                    ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                    : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}

            <button
              type="button"
              aria-pressed={alternanceOnly}
              onClick={() => setAlternanceOnly((v) => !v)}
              className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl border ml-auto cursor-pointer ${
                alternanceOnly
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold'
                  : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Possible en alternance
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredPathways.map((pathway) => {
              const isFav = favoriteFormationIds.includes(pathway.id);
              return (
                <article
                  key={pathway.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#2563EB] tabular-nums">
                          {pathway.levelLabel} · {pathway.duration}
                        </p>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                          {pathway.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleFavoriteFormation(pathway.id)}
                        aria-label={
                          isFav
                            ? `Retirer ${pathway.title} des formations favorites`
                            : `Enregistrer ${pathway.title} en formation favorite`
                        }
                        className={`min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-xl border cursor-pointer shrink-0 ${
                          isFav
                            ? 'bg-amber-50 border-amber-300 text-amber-800'
                            : 'bg-[#F7F8FA] border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isFav ? 'fill-amber-600' : ''}`} />
                      </button>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">{pathway.description}</p>

                    <dl className="space-y-2 pt-2 border-t border-slate-100 text-xs sm:text-sm">
                      <div>
                        <dt className="font-semibold text-slate-500">Conditions d’admission</dt>
                        <dd className="text-slate-800">{pathway.admission}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-500">Établissements</dt>
                        <dd className="text-slate-800">{pathway.establishments}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-500">Alternance</dt>
                        <dd className="text-slate-800">{pathway.alternanceInfo}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-500">Passerelles & poursuites</dt>
                        <dd className="text-slate-700">
                          {[...pathway.passerelles, ...pathway.poursuites].join(' · ')}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <a
                      href={pathway.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>{pathway.officialLinkLabel}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('visualizer')}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-[#F7F8FA] hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer"
                    >
                      <span>Voir un exemple métier</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ONGLET 2 : Visualiseur de parcours en 5 étapes */}
      {activeTab === 'visualizer' && (
        <section className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-6">
                <label
                  htmlFor="visualizer-career-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Métier visé
                </label>
                <select
                  id="visualizer-career-select"
                  value={activeCareer.id}
                  onChange={(e) => {
                    setCareerId(e.target.value);
                    setSelectedPaceIndex(0);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-900"
                >
                  {CAREERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.studyLevelLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-6 flex flex-wrap gap-2">
                {trainingTracks.map((track, idx) => (
                  <button
                    key={track.id}
                    type="button"
                    aria-pressed={selectedPaceIndex === idx}
                    onClick={() => setSelectedPaceIndex(idx)}
                    className={`min-h-[44px] flex-1 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                      selectedPaceIndex === idx
                        ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8]'
                        : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {track.paceLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {currentTrack && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#2563EB]">
                    {currentTrack.paceLabel} · {activeCareer.sector}
                  </p>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Itinéraire vers : {activeCareer.name}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onBuildPathwayForCareer(activeCareer.id)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer whitespace-nowrap"
                >
                  <Route className="w-4 h-4" />
                  <span>Construire mon plan d’action</span>
                </button>
              </div>

              {/* Chronologie visuelle en 5 étapes */}
              <ol className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {currentTrack.steps.map((st, idx) => (
                  <li
                    key={st.stage}
                    className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 space-y-1.5"
                  >
                    <p className="font-mono text-xs font-semibold text-[#2563EB]">
                      0{idx + 1}. {st.stage}
                    </p>
                    <h3 className="font-display text-sm font-bold text-slate-900">{st.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{st.detail}</p>
                  </li>
                ))}
              </ol>

              {/* Conditions, établissements, passerelles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-sm">
                <div className="rounded-xl border border-slate-200 p-4 space-y-1">
                  <p className="text-xs font-semibold text-slate-500">Conditions d’admission</p>
                  <p className="text-slate-800">{currentTrack.admissionSummary}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 space-y-1">
                  <p className="text-xs font-semibold text-slate-500">Établissements & alternance</p>
                  <p className="text-slate-800">{currentTrack.establishmentsSummary}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-4 space-y-1">
                  <p className="text-xs font-semibold text-slate-500">Passerelles possibles</p>
                  <p className="text-slate-800">{currentTrack.passerellesSummary}</p>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ONGLET 3 : Module 9 — Ressources officielles en France */}
      {activeTab === 'resources' && (
        <section className="space-y-5">
          <div className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 text-xs sm:text-sm text-slate-800 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
            <p>
              <strong>Sources officielles vérifiées :</strong> tous les portails ci-dessous sont
              des services publics ou réseaux institutionnels français fiables et gratuits.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                'all',
                'Orientation & Formations',
                'Admission & Diplômes',
                'Stages, Alternance & Emploi',
                'Vie pratique & Régions',
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={resourceCategory === cat}
                onClick={() => setResourceCategory(cat)}
                className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl border cursor-pointer ${
                  resourceCategory === cat
                    ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat === 'all' ? 'Toutes les ressources (10)' : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredResources.map((res) => (
              <article
                key={res.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{res.category}</span>
                    <span>Vérifié : {res.verifiedDate}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{res.name}</span>
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">{res.description}</p>
                  <p className="text-xs text-slate-600 bg-[#F7F8FA] rounded-lg px-3 py-2">
                    <strong>Utile pour :</strong> {res.usefulFor}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                    <span>{res.verifiedSource}</span>
                  </span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <span>Ouvrir le portail</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
