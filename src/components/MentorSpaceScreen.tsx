import { CheckCircle2, Lock, Printer, ShieldCheck, Users } from 'lucide-react';
import { CAREERS_BY_ID } from '../data/careers';
import { RIASEC_FAMILIES } from '../data/riasecMeta';
import { SKILL_CHALLENGES } from '../data/skillChallenges';
import {
  CompanionState,
  MentorSharingSettings,
  OrientationResult,
  StudentIdentity,
} from '../types/orientation';

interface MentorSpaceScreenProps {
  result: OrientationResult | null;
  identity: StudentIdentity;
  companion: CompanionState;
  onUpdateMentorSettings: (next: MentorSharingSettings) => void;
}

const GROUP_WORKSHOPS = [
  {
    id: 'ws-portrait',
    title: 'Atelier 1 — Le portrait chinois des métiers (25 min, en binôme)',
    goal: 'Chaque participant décrit 2 activités qu’il aime faire au quotidien sans nommer de métier, puis son binôme propose 3 pistes ou environnements possibles.',
  },
  {
    id: 'ws-parcours',
    title: 'Atelier 2 — Carte des passerelles en France (30 min, groupe de 4)',
    goal: 'À partir d’un métier choisi, tracer 2 chemins différents pour y parvenir (voie pro/alternance vs voie générale/supérieure) et vérifier qu’il existe toujours des rebonds.',
  },
  {
    id: 'ws-entretien',
    title: 'Atelier 3 — Simulation d’appel ou d’entretien de stage (30 min, classe ou CIO)',
    goal: 'S’entraîner à se présenter en 30 secondes (qui je suis, ce que j’aime, ce que je cherche) avec bienveillance et retours positifs du groupe.',
  },
  {
    id: 'ws-plan',
    title: 'Atelier 4 — Ma première action de la semaine (15 min, individuel + tour de table)',
    goal: 'Chaque jeune choisit une action simple de son plan d’action à réaliser dans les 7 jours (regarder une vidéo Onisep TV, noter 3 entreprises ou poser 1 question à un pro).',
  },
];

export function MentorSpaceScreen({
  result,
  identity,
  companion,
  onUpdateMentorSettings,
}: MentorSpaceScreenProps) {
  const settings = companion.mentorSharing;
  const minorLocked = settings.isMinorUnder15 && !settings.guardianConsentConfirmed;

  const updateField = <K extends keyof MentorSharingSettings>(
    key: K,
    value: MentorSharingSettings[K]
  ) => {
    onUpdateMentorSettings({ ...settings, [key]: value });
  };

  const toggleWorkshop = (id: string) => {
    const exists = settings.completedGroupActivities.includes(id);
    const next = exists
      ? settings.completedGroupActivities.filter((w) => w !== id)
      : [...settings.completedGroupActivities, id];
    updateField('completedGroupActivities', next);
  };

  const validatedSkills = SKILL_CHALLENGES.filter(
    (c) => companion.challengeProgress[c.id]?.status === 'valide'
  );
  const projectCareers = companion.projectCareerIds
    .map((id) => CAREERS_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 print:py-2">
      <header className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-3 print:border-0 print:p-0">
        <p className="text-xs sm:text-sm font-semibold text-[#2563EB] flex items-center gap-1.5">
          <Users className="w-4 h-4" />
          <span>Module 10 · Espace accompagnateur & vie de classe</span>
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Préparer un échange avec un adulte référent
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Conçu pour préparer un rendez-vous avec un professeur principal, un parent, un(e)
          Psy-EN au CIO ou un conseiller Mission Locale — dans le respect strict de ta vie privée.
        </p>
      </header>

      {/* RGPD & Consentement explicite */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 print:hidden">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Consentement et protection des mineurs (RGPD)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Aucune donnée n’est envoyée à un serveur tiers : tu choisis ici uniquement ce qui
              apparaîtra sur ta fiche de rendez-vous imprimable.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 space-y-3">
          <label className="flex items-start gap-2.5 text-sm text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.isMinorUnder15}
              onChange={(e) => updateField('isMinorUnder15', e.target.checked)}
              className="mt-1 rounded border-slate-300 text-[#2563EB]"
            />
            <span>J’ai moins de 15 ans (protection renforcée des données).</span>
          </label>

          {settings.isMinorUnder15 && (
            <label className="flex items-start gap-2.5 text-sm text-amber-950 bg-amber-50 border border-amber-200 rounded-xl p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.guardianConsentConfirmed}
                onChange={(e) => updateField('guardianConsentConfirmed', e.target.checked)}
                className="mt-1 rounded border-amber-400 text-[#2563EB]"
              />
              <span>
                <strong>Confirmation parentale :</strong> un parent ou responsable légal a pris
                connaissance de ce partage avant impression ou remise à l’accompagnateur.
              </span>
            </label>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600">
            Éléments que j’accepte de partager pendant l’entretien :
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            {[
              { key: 'shareRiasec' as const, label: 'Mon code RIASEC et mes 3 dimensions' },
              { key: 'shareProjects' as const, label: 'Mes métiers favoris et projets retenus' },
              { key: 'shareActionPlan' as const, label: 'L’avancement de mon plan d’action' },
              { key: 'shareChallenges' as const, label: 'Mes compétences validées en atelier' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 bg-white cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={settings[item.key]}
                  onChange={(e) => updateField(item.key, e.target.checked)}
                  className="rounded border-slate-300 text-[#2563EB]"
                />
                <span className="text-slate-800">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="mentor-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Questions à poser lors du rendez-vous (notes préparatoires)
          </label>
          <textarea
            id="mentor-notes"
            rows={3}
            value={settings.mentorNotes}
            onChange={(e) => updateField('mentorNotes', e.target.value)}
            placeholder="Ex. Quelles options choisir en 2de ? Comment demander une mini-immersion ?"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
          />
        </div>
      </section>

      {/* Fiche de synthèse consentie */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Fiche de préparation d’entretien (partage consenti)
            </h2>
            {identity.firstName || identity.schoolLevel ? (
              <p className="text-xs text-slate-500 mt-0.5">
                {[identity.firstName, identity.schoolLevel].filter(Boolean).join(' · ')}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            disabled={minorLocked}
            onClick={() => window.print()}
            className="print:hidden min-h-[42px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 rounded-xl cursor-pointer"
          >
            {minorLocked ? <Lock className="w-4 h-4" /> : <Printer className="w-4 h-4" />}
            <span>Imprimer cette fiche</span>
          </button>
        </div>

        {minorLocked ? (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
            Coche d’abord la case de confirmation parentale ci-dessus pour débloquer l’aperçu et
            l’impression de ta fiche de partage.
          </div>
        ) : (
          <div className="space-y-4 text-sm">
            {settings.shareRiasec && (
              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-500 mb-1">Profil d’intérêts RIASEC</p>
                {result ? (
                  <p className="text-slate-800">
                    Code <strong className="font-mono">{result.profile.code}</strong> —{' '}
                    {result.profile.topThree.map((f) => RIASEC_FAMILIES[f].name).join(', ')}
                  </p>
                ) : (
                  <p className="text-slate-500">Test RIASEC non encore complété.</p>
                )}
              </div>
            )}

            {settings.shareProjects && (
              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-500 mb-1">Pistes de métiers retenues</p>
                {projectCareers.length > 0 ? (
                  <p className="text-slate-800 font-medium">
                    {projectCareers.map((c) => `${c.name} (${c.studyLevelLabel})`).join(' · ')}
                  </p>
                ) : (
                  <p className="text-slate-500">Aucune piste sélectionnée dans Mon projet.</p>
                )}
              </div>
            )}

            {settings.shareActionPlan && (
              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-500 mb-1">Suivi du plan d’action</p>
                <p className="text-slate-800 tabular-nums">
                  {Object.values(companion.actionPlansByCareer).flat().filter((a) => a.status === 'terminee').length}{' '}
                  action(s) terminée(s) sur{' '}
                  {Object.values(companion.actionPlansByCareer).flat().length} planifiée(s).
                </p>
              </div>
            )}

            {settings.shareChallenges && (
              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-500 mb-1">
                  Compétences validées en atelier pratique
                </p>
                {validatedSkills.length > 0 ? (
                  <p className="text-slate-800">
                    {validatedSkills.map((c) => c.skillEarned).join(' · ')}
                  </p>
                ) : (
                  <p className="text-slate-500">Aucun mini-défi validé pour le moment.</p>
                )}
              </div>
            )}

            {settings.mentorNotes.trim() && (
              <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4">
                <p className="text-xs font-semibold text-[#1D4ED8] mb-1">Mes questions pour l’entretien</p>
                <p className="text-slate-800 whitespace-pre-wrap">{settings.mentorNotes}</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Ateliers collectifs */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 print:hidden">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Activités d’atelier collectif (classe, CIO ou Mission Locale)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            4 formats prêts à animer par un enseignant ou conseiller pour faciliter le dialogue en
            petit groupe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GROUP_WORKSHOPS.map((ws) => {
            const done = settings.completedGroupActivities.includes(ws.id);
            return (
              <article
                key={ws.id}
                className={`rounded-xl border p-4 space-y-2 ${
                  done ? 'bg-emerald-50/50 border-emerald-200' : 'bg-[#F7F8FA] border-slate-200'
                }`}
              >
                <h3 className="font-display text-sm font-bold text-slate-900">{ws.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{ws.goal}</p>
                <button
                  type="button"
                  onClick={() => toggleWorkshop(ws.id)}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg border cursor-pointer ${
                    done
                      ? 'bg-white border-emerald-300 text-[#059669]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{done ? 'Atelier réalisé' : 'Marquer réalisé'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
