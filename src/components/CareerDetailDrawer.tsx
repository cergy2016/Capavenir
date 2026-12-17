import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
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

  const pathwayLabel =
    career.pathwayCategory === 'rapide'
      ? 'Accès rapide'
      : career.pathwayCategory === 'emergent'
      ? 'Métier émergent ou en tension'
      : 'Parcours avec formation';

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
                <span>{career.sector}</span>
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
            {/* Pourquoi il correspond + score */}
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

            <p className="text-base text-slate-700 leading-relaxed">{career.shortTagline}</p>

            {/* Infos clés (études + salaire daté/sourcé) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 p-4 bg-[#F7F8FA]">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-1">
                  <GraduationCap className="w-4 h-4 text-[#2563EB]" />
                  <span>Niveau d’études requis</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{career.studyLevelLabel}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 bg-[#F7F8FA]">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-1">
                  <Wallet className="w-4 h-4 text-[#059669]" />
                  <span>Salaire indicatif en France</span>
                </div>
                <p className="text-sm font-semibold text-slate-900 tabular-nums">
                  {career.salaryRange.label}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">{deepProfile.salarySourceNote}</p>
              </div>
            </div>

            {/* Module 3 : Une journée dans la peau de... */}
            <section className="rounded-2xl border border-slate-200 bg-[#F7F8FA] p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  {deepProfile.typicalDayTitle}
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

            {/* Missions principales */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Missions principales au quotidien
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

            {/* Outils & Environnement */}
            <section className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-slate-700" />
                  <h3 className="font-display text-sm font-bold text-slate-900">Outils utilisés</h3>
                </div>
                <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                  {deepProfile.toolsUsed.map((tool, i) => (
                    <li key={i}>{tool}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-700" />
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Environnement & contraintes
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{deepProfile.workEnvironment}</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {deepProfile.physicalAndScheduleConstraints}
                </p>
              </div>
            </section>

            {/* Compétences & Qualités */}
            <section className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Compétences techniques à acquérir
                </h3>
                <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                  {deepProfile.technicalSkills.map((sk, i) => (
                    <li key={i}>{sk}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Qualités utiles au quotidien
                </h3>
                <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                  {deepProfile.qualitiesNeeded.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Avantages & Difficultés réalistes */}
            <section className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/80 p-4 space-y-2">
                <h3 className="font-display text-sm font-bold text-emerald-950 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#059669]" />
                  <span>Les points positifs</span>
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                  {deepProfile.advantages.map((adv, i) => (
                    <li key={i}>{adv}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-4 space-y-2">
                <h3 className="font-display text-sm font-bold text-amber-950 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  <span>Difficultés à anticiper</span>
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                  {deepProfile.difficulties.map((diff, i) => (
                    <li key={i}>{diff}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Formations possibles en France */}
            <section
              ref={formationsRef}
              className={`pt-4 border-t border-slate-200 scroll-mt-24 ${
                focusSection === 'formations' ? 'rounded-xl bg-blue-50/40 p-4 border border-blue-200/80' : ''
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Formations possibles en France
                </h3>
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
              <p className="mt-2.5 text-xs text-slate-500">
                {career.constraints.alternanceFriendly
                  ? 'Ce parcours est souvent accessible en alternance ou apprentissage (à explorer sur Parcoursup, Affelnet ou La Bonne Alternance).'
                  : 'Ce parcours s’effectue principalement en formation initiale ou école (fiches détaillées sur Onisep.fr et Parcoursup).'}
              </p>
            </section>

            {/* Débouchés et évolutions possibles */}
            <section className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Débouchés et évolutions possibles
                </h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{career.outlook}</p>
              <p className="text-xs text-slate-500">{deepProfile.employmentOutlookNote}</p>
              <ul className="space-y-1 text-sm text-slate-700 list-disc pl-4">
                {deepProfile.evolutionPaths.map((ev, i) => (
                  <li key={i}>{ev}</li>
                ))}
              </ul>
            </section>

            {/* Vidéos et immersions métier sur YouTube */}
            {getCareerVideoQueries(career.id).length > 0 && (
              <section
                ref={videosRef}
                aria-label="Découvrir ce métier en vidéo"
                className={`pt-4 border-t border-slate-200 space-y-3 scroll-mt-24 ${
                  focusSection === 'videos' ? 'rounded-xl bg-blue-50/40 p-4 border border-blue-200/80' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-4 h-4 text-[#2563EB]" />
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Découvrir ce métier en vidéo
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Recherches conseillées sur YouTube (Onisep TV, France Travail, Parcours Métiers,
                  Lumni, Maintenant j’aime le lundi) :
                </p>
                <div className="space-y-2">
                  {getCareerVideoQueries(career.id).map((query) => (
                    <a
                      key={query}
                      href={buildYoutubeSearchUrl(query)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] hover:bg-blue-50/70 border border-slate-200 hover:border-blue-200 text-sm font-medium text-slate-800 hover:text-[#1D4ED8] transition-colors"
                    >
                      <span className="leading-snug">« {query} »</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Profil RIASEC associé */}
            <section className="pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <Compass className="w-4 h-4 text-slate-700" />
                <h3 className="font-display text-base font-bold text-slate-900">
                  Dimensions RIASEC associées
                </h3>
              </div>
              <div className="space-y-1.5 text-sm text-slate-700">
                {career.riasecCodes.map((code) => {
                  if (!code) return null;
                  const meta = RIASEC_FAMILIES[code];
                  return (
                    <p key={code}>
                      <span className="font-semibold text-slate-900">
                        {meta.name} ({code})
                      </span>{' '}
                      : {meta.shortDesc}
                    </p>
                  );
                })}
              </div>
            </section>

            {/* Alternatives de métiers proches */}
            <section className="pt-4 border-t border-slate-200">
              <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                Alternatives de métiers proches à découvrir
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
