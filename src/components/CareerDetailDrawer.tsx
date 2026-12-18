import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FileCheck2,
  Globe,
  GraduationCap,
  MapPin,
  PlayCircle,
  Route,
  Sparkles,
  TrendingUp,
  Wallet,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CAREER_CATEGORIES_BY_ID } from '../data/careerCategories';
import { getCareerDeepProfile } from '../data/careerDeepProfiles';
import { CAREERS } from '../data/careers';
import { RIASEC_FAMILIES } from '../data/riasecMeta';
import { buildYoutubeSearchUrl, getCareerVideoQueries } from '../data/videoResources';
import { Career } from '../types/orientation';

interface CareerDetailDrawerProps {
  career: Career | null;
  compatibilityScore?: number;
  whyItFits?: string;
  focusSection?: 'overview' | 'formations' | 'videos';
  isFavorite: boolean;
  isInProject?: boolean;
  onClose: () => void;
  onToggleFavorite: (careerId: string) => void;
  onBuildPathway?: (careerId: string) => void;
  onDismiss?: (careerId: string) => void;
  onSelectAlternative: (career: Career) => void;
}

export function CareerDetailDrawer({
  career,
  compatibilityScore,
  whyItFits,
  focusSection = 'overview',
  isFavorite,
  isInProject = false,
  onClose,
  onToggleFavorite,
  onBuildPathway,
  onDismiss,
  onSelectAlternative,
}: CareerDetailDrawerProps) {
  const formationsRef = useRef<HTMLElement | null>(null);
  const videosRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!career) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [career, onClose]);

  useEffect(() => {
    if (!career) return;
    if (focusSection === 'formations' && formationsRef.current) {
      formationsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (focusSection === 'videos' && videosRef.current) {
      videosRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [career, focusSection]);

  if (!career) return null;

  const deepProfile = getCareerDeepProfile(career);
  const catMeta = career.categoryId ? CAREER_CATEGORIES_BY_ID[career.categoryId] : null;
  const videoQueries = getCareerVideoQueries(career.id);

  const pathwayLabel =
    career.pathwayCategory === 'rapide'
      ? 'Accès rapide'
      : career.pathwayCategory === 'emergent'
      ? 'Métier émergent ou en tension'
      : 'Parcours avec formation';

  const sectorTypeLabel =
    career.sectorType === 'public'
      ? 'Fonction publique'
      : career.sectorType === 'prive'
      ? 'Secteur privé / indépendant'
      : 'Public & Privé';

  const studyBarPercent =
    career.qualificationLevel === 'infra_bac'
      ? 25
      : career.qualificationLevel === 'bac'
      ? 45
      : career.qualificationLevel === 'bac_2_3'
      ? 70
      : career.qualificationLevel === 'bac_5_plus'
      ? 95
      : career.studyLevel === 'court'
      ? 30
      : career.studyLevel === 'intermediaire'
      ? 65
      : 90;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-career-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white h-full overflow-y-auto shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* En-tête collant du panneau */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                <span>{catMeta ? `${catMeta.id} · ${catMeta.shortLabel}` : career.sector}</span>
                <span aria-hidden="true">·</span>
                <span>{pathwayLabel}</span>
                <span aria-hidden="true">·</span>
                <span>RIASEC {career.riasecCodes.join('-')}</span>
              </div>
              <h2
                id="drawer-career-title"
                className="font-display text-xl sm:text-2xl font-bold text-slate-900"
              >
                {career.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fiche métier"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            {/* 1. Découvrir le métier & compatibilité */}
            <section className="space-y-3">
              {(whyItFits || typeof compatibilityScore === 'number') && (
                <div className="rounded-xl bg-blue-50/70 border border-blue-200/70 p-4 space-y-1.5">
                  {typeof compatibilityScore === 'number' && (
                    <p className="text-xs font-semibold text-[#1D4ED8] tabular-nums">
                      Compatibilité estimée avec ton profil : {compatibilityScore} %
                    </p>
                  )}
                  {whyItFits && (
                    <p className="text-sm text-slate-800 leading-relaxed">{whyItFits}</p>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>1. Découvrir le métier</span>
              </div>
              <p className="text-base text-slate-800 leading-relaxed">{career.shortTagline}</p>
              {catMeta && (
                <p className="text-xs text-slate-500">
                  Catégorie {catMeta.id} : {catMeta.label}
                </p>
              )}
              <div className="space-y-1 text-xs text-slate-600 pt-1">
                {career.riasecCodes.map((code) => {
                  if (!code) return null;
                  const meta = RIASEC_FAMILIES[code];
                  return (
                    <p key={code}>
                      <span className="font-semibold text-slate-800">
                        {meta.name} ({code})
                      </span>{' '}
                      : {meta.shortDesc}
                    </p>
                  );
                })}
              </div>
            </section>

            {/* 2. Une journée type */}
            <section className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  2. {deepProfile.typicalDayTitle}
                </h3>
              </div>
              <div className="space-y-2.5">
                {deepProfile.typicalDaySlots.map((slot) => (
                  <div
                    key={slot.period}
                    className="bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5"
                  >
                    <p className="text-xs font-semibold text-[#2563EB] mb-0.5">{slot.period}</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{slot.activity}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Missions principales */}
            <section className="pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  3. Missions principales au quotidien
                </h3>
              </div>
              <ul className="space-y-2.5">
                {career.missions.map((mission, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. Compétences, qualités & outils */}
            <section className="pt-4 border-t border-slate-200 space-y-4">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  4. Compétences, qualités & outils
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    Compétences clés
                  </h4>
                  <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                    {deepProfile.technicalSkills.map((sk, i) => (
                      <li key={i}>{sk}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    Qualités utiles
                  </h4>
                  <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                    {deepProfile.qualitiesNeeded.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display text-sm font-bold text-slate-900">
                  Outils & équipements utilisés
                </h4>
                <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                  {deepProfile.toolsUsed.map((tool, i) => (
                    <li key={i}>{tool}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 5. Environnement & conditions */}
            <section className="pt-4 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  5. Environnement & conditions d’exercice
                </h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{deepProfile.workEnvironment}</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {deepProfile.physicalAndScheduleConstraints}
              </p>
            </section>

            {/* 6. Études & formations en France */}
            <section
              ref={formationsRef}
              className={`pt-4 border-t border-slate-200 scroll-mt-24 space-y-3 ${
                focusSection === 'formations'
                  ? 'rounded-xl bg-blue-50/40 p-4 border border-blue-200/80'
                  : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  6. Études & formations en France
                </h3>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800">{career.studyLevelLabel}</span>
                  <span className="text-slate-500">Durée / niveau indicatif</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2563EB] rounded-full"
                    style={{ width: `${studyBarPercent}%` }}
                  />
                </div>
              </div>

              <ul className="space-y-2">
                {career.formationsFrance.map((formation, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200/80 rounded-lg px-3.5 py-2.5 leading-relaxed"
                  >
                    {formation}
                  </li>
                ))}
              </ul>
            </section>

            {/* 7. Conditions d’accès & statut */}
            <section className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  7. Conditions d’accès & statut
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-2.5">
                  <p className="text-slate-500">Dès la 3e</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {career.accessibleAfter3e ? 'Oui (CAP / Bac Pro)' : 'Plutôt post-Bac'}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-2.5">
                  <p className="text-slate-500">Alternance</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {career.constraints.alternanceFriendly ? 'Courante' : 'Voie scolaire / école'}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-2.5">
                  <p className="text-slate-500">Secteur</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{sectorTypeLabel}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F7F8FA] p-2.5">
                  <p className="text-slate-500">Accès encadré</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    {career.concoursRequired
                      ? 'Concours requis'
                      : career.regulatedProfession
                      ? 'Métier réglementé'
                      : 'Accès direct'}
                  </p>
                </div>
              </div>
              {career.accessRequirements && career.accessRequirements.length > 0 && (
                <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                  {career.accessRequirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              )}
            </section>

            {/* 8. Salaire en France (Brut & Net) */}
            <section className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-[#059669]" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  8. Salaire indicatif en France
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200 p-3.5 bg-[#F7F8FA]">
                  <p className="text-xs text-slate-500 mb-1">Fourchette nette mensuelle</p>
                  <p className="text-sm font-semibold text-slate-900 tabular-nums">
                    {career.salaryRange.label}
                  </p>
                </div>
                {career.grossSalary && (
                  <>
                    <div className="rounded-xl border border-slate-200 p-3.5 bg-[#F7F8FA]">
                      <p className="text-xs text-slate-500 mb-1">Brut débutant</p>
                      <p className="text-sm font-semibold text-slate-900 tabular-nums">
                        {career.grossSalary.beginner}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-3.5 bg-[#F7F8FA]">
                      <p className="text-xs text-slate-500 mb-1">Brut expérimenté</p>
                      <p className="text-sm font-semibold text-slate-900 tabular-nums">
                        {career.grossSalary.experienced}
                      </p>
                    </div>
                  </>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {deepProfile.salarySourceNote}
              </p>
            </section>

            {/* 9. Débouchés et évolutions possibles */}
            <section className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  9. Débouchés & évolutions possibles
                </h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{career.outlook}</p>
              {career.employment?.sectors && career.employment.sectors.length > 0 && (
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Employeurs typiques :</span>{' '}
                  {career.employment.sectors.join(' · ')}
                </p>
              )}
              <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                {deepProfile.evolutionPaths.map((ev, i) => (
                  <li key={i}>{ev}</li>
                ))}
              </ul>
            </section>

            {/* 10. Avantages & Points d’attention */}
            <section className="pt-4 border-t border-slate-200 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                10. Points positifs & points d’attention
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-4 space-y-2">
                  <h4 className="font-display text-sm font-bold text-emerald-950 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#059669]" />
                    <span>Points positifs</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                    {deepProfile.advantages.map((adv, i) => (
                      <li key={i}>{adv}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-4 space-y-2">
                  <h4 className="font-display text-sm font-bold text-amber-950 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <span>À anticiper</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                    {deepProfile.difficulties.map((diff, i) => (
                      <li key={i}>{diff}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 11. Métiers proches & alternatives */}
            <section className="pt-4 border-t border-slate-200">
              <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                11. Métiers proches & passerelles à explorer
              </h3>
              <div className="flex flex-wrap gap-2">
                {career.alternatives.map((altName) => {
                  const target = CAREERS.find(
                    (c) =>
                      c.name.toLowerCase() === altName.toLowerCase() ||
                      c.name.toLowerCase().includes(altName.toLowerCase())
                  );
                  if (!target) {
                    return (
                      <span
                        key={altName}
                        className="text-sm text-slate-600 px-3 py-1.5 bg-slate-100 rounded-lg"
                      >
                        {altName}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={altName}
                      type="button"
                      onClick={() => onSelectAlternative(target)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-sm font-medium text-slate-800 bg-[#F7F8FA] hover:bg-blue-50 hover:text-[#1D4ED8] border border-slate-200 rounded-xl transition-colors cursor-pointer"
                    >
                      <span>{target.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 12. Vidéos & Ressources officielles françaises */}
            <section
              ref={videosRef}
              aria-label="Vidéos et ressources officielles"
              className={`pt-4 border-t border-slate-200 space-y-4 scroll-mt-24 ${
                focusSection === 'videos'
                  ? 'rounded-xl bg-blue-50/40 p-4 border border-blue-200/80'
                  : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <PlayCircle className="w-4 h-4 text-[#2563EB]" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  12. Vidéos & ressources officielles
                </h3>
              </div>

              {videoQueries.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-600">
                    Recherches vidéo YouTube (Onisep TV, France Travail, Parcours Métiers)
                  </p>
                  {videoQueries.map((query) => (
                    <a
                      key={query}
                      href={buildYoutubeSearchUrl(query)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] w-full flex items-center justify-between gap-3 px-3.5 py-2 rounded-xl bg-[#F7F8FA] hover:bg-blue-50/70 border border-slate-200 hover:border-blue-200 text-sm font-medium text-slate-800 hover:text-[#1D4ED8] transition-colors"
                    >
                      <span className="leading-snug">« {query} »</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                    </a>
                  ))}
                </div>
              )}

              {career.officialResources && career.officialResources.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#059669]" />
                    <span>Portails officiels d’orientation & d’emploi en France</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {career.officialResources.map((res) => (
                      <a
                        key={res.label}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 text-xs font-medium text-slate-800 hover:text-emerald-900 transition-colors"
                      >
                        <span className="leading-snug">{res.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Barre d'action en bas du tiroir */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-2.5">
          {onBuildPathway && (
            <button
              type="button"
              onClick={() => {
                onBuildPathway(career.id);
                onClose();
              }}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Route className="w-4 h-4" />
              <span>{isInProject ? 'Voir mon plan d’action' : 'Construire mon parcours'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleFavorite(career.id)}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isFavorite
                ? 'bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100'
                : onBuildPathway
                ? 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-50'
                : 'flex-1 bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-amber-600 text-amber-700' : ''}`} />
            <span>{isFavorite ? 'Favori' : 'Ajouter aux favoris'}</span>
          </button>

          {onDismiss && (
            <button
              type="button"
              onClick={() => {
                onDismiss(career.id);
                onClose();
              }}
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
            >
              Écarter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
