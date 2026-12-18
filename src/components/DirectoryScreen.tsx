import { ArrowRight, Bookmark, PlayCircle, RotateCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS } from '../data/careers';
import { CAREER_CATEGORIES, CAREER_CATEGORIES_BY_ID } from '../data/careerCategories';
import { RIASEC_FAMILIES, RIASEC_ORDER } from '../data/riasecMeta';
import {
  DEFAULT_DIRECTORY_FILTERS,
  DirectoryFilterCriteria,
  DirectorySortOption,
  filterAndSortCareers,
  getCategoryCounts,
} from '../logic/directoryFilters';
import {
  Career,
  CareerCategoryId,
  QualificationLevel,
  SectorType,
} from '../types/orientation';
import { CareerDetailDrawer } from './CareerDetailDrawer';
import { TrustedVideoChannelsCard } from './TrustedVideoChannelsCard';

interface DirectoryScreenProps {
  favoriteIds: string[];
  projectCareerIds: string[];
  onToggleFavorite: (careerId: string) => void;
  onBuildCareerPathway: (careerId: string) => void;
  onStartQuiz: () => void;
}

const PAGE_STEP = 36;

export function DirectoryScreen({
  favoriteIds,
  projectCareerIds,
  onToggleFavorite,
  onBuildCareerPathway,
  onStartQuiz,
}: DirectoryScreenProps) {
  const [filters, setFilters] = useState<DirectoryFilterCriteria>(DEFAULT_DIRECTORY_FILTERS);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_STEP);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [drawerFocus, setDrawerFocus] = useState<'overview' | 'videos'>('overview');

  const categoryCounts = useMemo(() => getCategoryCounts(CAREERS), []);

  const filtered = useMemo(() => filterAndSortCareers(CAREERS, filters), [filters]);

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.categoryId !== 'ALL' ||
    filters.qualificationLevel !== 'ALL' ||
    filters.riasecFamily !== 'ALL' ||
    filters.sectorType !== 'ALL' ||
    filters.alternanceOnly ||
    filters.after3eOnly ||
    filters.regulatedOrConcoursOnly ||
    filters.sortBy !== 'default';

  const updateFilters = (patch: Partial<DirectoryFilterCriteria>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setVisibleCount(PAGE_STEP);
  };

  const resetFilters = () => {
    setFilters(DEFAULT_DIRECTORY_FILTERS);
    setVisibleCount(PAGE_STEP);
  };

  const displayedCareers = filtered.slice(0, visibleCount);
  const remainingCount = Math.max(0, filtered.length - displayedCareers.length);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
            Explorer les {CAREERS.length} métiers
          </h1>
          <p className="text-base text-slate-600">
            Fiches complètes réparties sur 13 domaines professionnels en France (A à M) : missions,
            formations dès la 3e ou post-Bac, salaires brut/net et ressources officielles.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartQuiz}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Faire le test (36 questions)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <label htmlFor="career-search" className="sr-only">
              Rechercher un métier, un secteur, une compétence ou un diplôme
            </label>
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="career-search"
              type="search"
              value={filters.search}
              onChange={(e) => updateFilters({ search: e.target.value })}
              placeholder="Rechercher métier, compétence, CAP, BTS, Master…"
              className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="category-filter" className="sr-only">
              Filtrer par catégorie professionnelle
            </label>
            <select
              id="category-filter"
              value={filters.categoryId}
              onChange={(e) =>
                updateFilters({ categoryId: e.target.value as CareerCategoryId | 'ALL' })
              }
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="ALL">Toutes les catégories ({CAREERS.length})</option>
              {CAREER_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.id} · {cat.shortLabel} ({categoryCounts[cat.id]})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="sort-filter" className="sr-only">
              Trier les métiers
            </label>
            <select
              id="sort-filter"
              value={filters.sortBy}
              onChange={(e) => updateFilters({ sortBy: e.target.value as DirectorySortOption })}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="default">Tri : Sélection CapAvenir</option>
              <option value="az">Tri : Ordre A → Z</option>
              <option value="za">Tri : Ordre Z → A</option>
              <option value="study_asc">Tri : Durée d’études (court → long)</option>
              <option value="category">Tri : Par catégorie (A–M)</option>
            </select>
          </div>
        </div>

        {/* Deuxième rangée : Niveau, Secteur, Options pratiques */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-full sm:w-auto">
            <label htmlFor="study-filter" className="sr-only">
              Filtrer par niveau d’études
            </label>
            <select
              id="study-filter"
              value={filters.qualificationLevel}
              onChange={(e) =>
                updateFilters({
                  qualificationLevel: e.target.value as QualificationLevel | 'ALL',
                })
              }
              className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="ALL">Tous niveaux d’études</option>
              <option value="infra_bac">Infra-Bac (CAP, MC, sans diplôme)</option>
              <option value="bac">Bac / Bac Pro / BP / BTM</option>
              <option value="bac_2_3">Bac +2 à Bac +3 (BTS, BUT, Licence)</option>
              <option value="bac_5_plus">Bac +5 et plus (Master, Ingénieur, Doctorat)</option>
            </select>
          </div>

          <div className="w-full sm:w-auto">
            <label htmlFor="sector-type-filter" className="sr-only">
              Filtrer par statut public ou privé
            </label>
            <select
              id="sector-type-filter"
              value={filters.sectorType}
              onChange={(e) => updateFilters({ sectorType: e.target.value as SectorType | 'ALL' })}
              className="w-full sm:w-auto min-h-[40px] px-3 py-1.5 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="ALL">Public & Privé</option>
              <option value="prive">Secteur privé / indépendant</option>
              <option value="public">Fonction publique / concours</option>
              <option value="mixte">Les deux (public & privé)</option>
            </select>
          </div>

          <label className="min-h-[40px] inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap">
            <input
              type="checkbox"
              checked={filters.alternanceOnly}
              onChange={(e) => updateFilters({ alternanceOnly: e.target.checked })}
              className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Alternance</span>
          </label>

          <label className="min-h-[40px] inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap">
            <input
              type="checkbox"
              checked={filters.after3eOnly}
              onChange={(e) => updateFilters({ after3eOnly: e.target.checked })}
              className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Dès la 3e</span>
          </label>

          <label className="min-h-[40px] inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap">
            <input
              type="checkbox"
              checked={filters.regulatedOrConcoursOnly}
              onChange={(e) => updateFilters({ regulatedOrConcoursOnly: e.target.checked })}
              className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Concours / réglementé</span>
          </label>
        </div>

        {/* Filtres RIASEC + compteur */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl"
            role="tablist"
            aria-label="Filtrer par famille RIASEC"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filters.riasecFamily === 'ALL'}
              onClick={() => updateFilters({ riasecFamily: 'ALL' })}
              className={`min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filters.riasecFamily === 'ALL'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Toutes les familles
            </button>
            {RIASEC_ORDER.map((fam) => (
              <button
                key={fam}
                type="button"
                role="tab"
                aria-selected={filters.riasecFamily === fam}
                onClick={() => updateFilters({ riasecFamily: fam })}
                className={`min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filters.riasecFamily === fam
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {RIASEC_FAMILIES[fam].name} ({fam})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
              {filtered.length} métier{filtered.length > 1 ? 's' : ''} disponible
              {filtered.length > 1 ? 's' : ''}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Grille de métiers */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
          <p className="font-display text-lg font-bold text-slate-900">
            Aucun métier ne correspond à cette combinaison de critères
          </p>
          <p className="text-sm text-slate-600">
            Essaie d’élargir un filtre ou de rechercher un mot-clé plus large.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[42px] px-4 py-2 text-sm font-semibold text-[#2563EB] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer transition-colors"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedCareers.map((career) => {
              const isFav = favoriteIds.includes(career.id);
              const catMeta = career.categoryId
                ? CAREER_CATEGORIES_BY_ID[career.categoryId]
                : null;
              const tags: string[] = [];
              if (career.constraints.alternanceFriendly) tags.push('Alternance');
              if (career.accessibleAfter3e) tags.push('Dès la 3e');
              if (career.concoursRequired) tags.push('Concours');
              else if (career.regulatedProfession) tags.push('Réglementé');
              if (career.sectorType === 'public') tags.push('Public');

              return (
                <article
                  key={career.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500">
                      {catMeta ? `${catMeta.id} · ${catMeta.shortLabel}` : career.sector} · RIASEC{' '}
                      {career.riasecCodes.join('-')}
                    </p>
                    <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      {career.name}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{career.shortTagline}</p>
                    <div className="pt-1 space-y-1">
                      <p className="text-xs font-medium text-slate-700 tabular-nums">
                        {career.studyLevelLabel} · {career.salaryRange.label}
                      </p>
                      {tags.length > 0 && (
                        <p className="text-[11px] text-slate-500">{tags.join(' · ')}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDrawerFocus('overview');
                        setSelectedCareer(career);
                      }}
                      className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Explorer ce métier</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setDrawerFocus('videos');
                        setSelectedCareer(career);
                      }}
                      aria-label={`Voir les vidéos pour ${career.name}`}
                      className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#1D4ED8] bg-[#F7F8FA] hover:bg-blue-50 border border-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>Vidéos</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(career.id)}
                      aria-label={
                        isFav
                          ? `Retirer ${career.name} des favoris`
                          : `Ajouter ${career.name} à mes favoris`
                      }
                      className={`min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-amber-50 border-amber-300 text-amber-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isFav ? 'fill-amber-600 text-amber-700' : ''}`} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
              >
                Afficher {Math.min(PAGE_STEP, remainingCount)} métiers suivants (
                {displayedCareers.length} / {filtered.length})
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Tout afficher ({filtered.length})
              </button>
            </div>
          )}
        </div>
      )}

      <TrustedVideoChannelsCard />

      <CareerDetailDrawer
        career={selectedCareer}
        focusSection={drawerFocus}
        isFavorite={selectedCareer ? favoriteIds.includes(selectedCareer.id) : false}
        isInProject={selectedCareer ? projectCareerIds.includes(selectedCareer.id) : false}
        onClose={() => setSelectedCareer(null)}
        onToggleFavorite={onToggleFavorite}
        onBuildPathway={onBuildCareerPathway}
        onSelectAlternative={(alt) => {
          setDrawerFocus('overview');
          setSelectedCareer(alt);
        }}
      />
    </div>
  );
}
