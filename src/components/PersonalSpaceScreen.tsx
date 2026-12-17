import {
  Award,
  Bookmark,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  FlaskConical,
  GitBranch,
  GraduationCap,
  ListTodo,
  MessageSquare,
  Printer,
  Route,
  Users,
} from 'lucide-react';
import { CAREERS_BY_ID } from '../data/careers';
import { FORMATION_PATHWAYS } from '../data/formations';
import { RIASEC_FAMILIES } from '../data/riasecMeta';
import { SKILL_CHALLENGES } from '../data/skillChallenges';
import { computeGlobalProgressSummary } from '../logic/actionPlan';
import {
  generateShareableActionPlanHtml,
  generateShareableHtmlReport,
} from '../logic/exportSummary';
import { CompanionState, OrientationResult, StudentIdentity } from '../types/orientation';
import { ActiveView } from './Navbar';

interface PersonalSpaceScreenProps {
  result: OrientationResult | null;
  identity: StudentIdentity;
  favoriteIds: string[];
  companion: CompanionState;
  onNavigate: (view: ActiveView) => void;
  onSelectProjectCareer: (careerId: string) => void;
  onStartQuiz: () => void;
}

export function PersonalSpaceScreen({
  result,
  identity,
  favoriteIds,
  companion,
  onNavigate,
  onSelectProjectCareer,
  onStartQuiz,
}: PersonalSpaceScreenProps) {
  const summary = computeGlobalProgressSummary(Boolean(result), favoriteIds, companion);

  const activeCareer =
    (companion.activeProjectCareerId
      ? CAREERS_BY_ID[companion.activeProjectCareerId]
      : undefined) ??
    (companion.projectCareerIds[0] ? CAREERS_BY_ID[companion.projectCareerIds[0]] : undefined);

  const activePlan = activeCareer ? companion.actionPlansByCareer[activeCareer.id] ?? [] : [];
  const nextActions = activePlan.filter((a) => a.status !== 'terminee').slice(0, 3);

  const validatedChallenges = SKILL_CHALLENGES.filter(
    (c) => companion.challengeProgress[c.id]?.status === 'valide'
  );

  const favoriteFormations = FORMATION_PATHWAYS.filter((f) =>
    companion.favoriteFormationIds.includes(f.id)
  );

  const handleDownloadBilanHtml = () => {
    if (!result) return;
    const html = generateShareableHtmlReport(result, favoriteIds, identity);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bilan-capavenir-${result.profile.code.toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadActionPlanHtml = () => {
    if (!activeCareer || activePlan.length === 0) return;
    const html = generateShareableActionPlanHtml(
      activeCareer.name,
      activeCareer.sector,
      activeCareer.studyLevelLabel,
      activePlan,
      identity
    );
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plan-action-${activeCareer.id}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const displayName = [identity.firstName.trim(), identity.lastName.trim()].filter(Boolean).join(' ');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* En-tête + progression globale */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Module 8 · Tableau de bord personnel
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {displayName ? `Mon espace personnel — ${displayName}` : 'Mon espace personnel'}
            </h1>
            <p className="text-sm text-slate-600">
              Retrouve au même endroit ton profil, tes pistes de métiers, tes formations, tes défis
              pratiques, tes candidatures et ton plan d’action.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {result && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('report')}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Bilan PDF / Mail</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBilanHtml}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Bilan (.html)</span>
                </button>
              </>
            )}
            {activeCareer && activePlan.length > 0 && (
              <button
                type="button"
                onClick={handleDownloadActionPlanHtml}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Plan d’action (.html)</span>
              </button>
            )}
          </div>
        </div>

        {/* Barre de progression globale + indicateur central des démarches concrètes */}
        <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-sm font-semibold text-slate-800 block">
                Avancement global de ton projet d’avenir
              </span>
              <span className="text-xs text-slate-600">
                Ce qui compte le plus : tes démarches réelles sur le terrain et en pratique.
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div
                data-testid="concrete-actions-badge"
                className="px-3.5 py-1.5 rounded-xl bg-white border border-blue-200 text-xs sm:text-sm font-semibold text-[#1D4ED8] whitespace-nowrap"
              >
                <span className="font-mono font-extrabold tabular-nums">
                  {summary.concreteActionsCount}
                </span>{' '}
                démarche{summary.concreteActionsCount > 1 ? 's' : ''} concrète
                {summary.concreteActionsCount > 1 ? 's' : ''} réalisée
                {summary.concreteActionsCount > 1 ? 's' : ''}
              </div>
              <span className="font-mono text-lg font-bold text-[#2563EB] tabular-nums whitespace-nowrap">
                {summary.completionPercent} %
              </span>
            </div>
          </div>

          <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2563EB] rounded-full transition-[width] duration-300"
              style={{ width: `${summary.completionPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-1 text-xs">
            {[
              { label: 'Exploration', done: summary.hasOrientationResult || summary.testedHypothesesCount > 0 },
              { label: 'Projet choisi', done: summary.projectsCount > 0 },
              { label: 'Formations', done: summary.favoriteFormationsCount > 0 },
              { label: 'Plan d’action', done: summary.actionDone > 0 },
              { label: 'Défis / 30 j', done: summary.challengesValidated > 0 || summary.thirtyDayDone > 0 },
              { label: 'Rencontres', done: (companion.encounters?.length ?? 0) > 0 },
              { label: 'CV / Suivi', done: summary.hasCvDraft || summary.applicationsCount > 0 },
            ].map((m) => (
              <div
                key={m.label}
                className={`rounded-lg px-2.5 py-2 border flex items-center gap-1.5 ${
                  m.done
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 font-semibold'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${m.done ? 'text-[#059669]' : 'text-slate-300'}`}
                />
                <span className="truncate">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grille des rubriques personnelles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Résumé RIASEC */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#2563EB]" />
              <span>Mon profil RIASEC</span>
            </h2>
            {result && (
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                Voir le bilan
              </button>
            )}
          </div>

          {result ? (
            <div className="space-y-3">
              <p className="font-mono text-xl font-extrabold text-[#2563EB]">
                Code {result.profile.compactCode} ({result.profile.code})
              </p>
              <p className="text-sm text-slate-700">{result.profile.personalizedTitle}</p>
              <div className="flex flex-wrap gap-2">
                {result.profile.topThree.map((fam) => (
                  <span
                    key={fam}
                    className="px-3 py-1.5 text-xs font-semibold bg-[#F7F8FA] border border-slate-200 rounded-lg text-slate-800"
                  >
                    {RIASEC_FAMILIES[fam].name} ({result.scores[fam]}/20)
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-slate-600">
                Tu n’as pas encore passé le questionnaire d’orientation (36 questions, 5–8 min).
              </p>
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] rounded-xl cursor-pointer"
              >
                Faire le test d’orientation
              </button>
            </div>
          )}
        </section>

        {/* 2. Mes projets d'avenir & favoris */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Route className="w-4 h-4 text-[#2563EB]" />
              <span>Mes projets & métiers favoris</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('project')}
              className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
            >
              Ouvrir Mon projet
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1.5">
                Projets sélectionnés ({companion.projectCareerIds.length})
              </p>
              {companion.projectCareerIds.length === 0 ? (
                <p className="text-xs text-slate-500">Aucun projet encore sélectionné.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {companion.projectCareerIds.map((id) => {
                    const c = CAREERS_BY_ID[id];
                    if (!c) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectProjectCareer(id)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-lg cursor-pointer"
                      >
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500 mb-1.5 flex items-center gap-1">
                <Bookmark className="w-3.5 h-3.5 text-amber-600" />
                <span>Métiers favoris ({favoriteIds.length})</span>
              </p>
              {favoriteIds.length === 0 ? (
                <p className="text-xs text-slate-500">Aucun métier enregistré en favori.</p>
              ) : (
                <p className="text-xs text-slate-700">
                  {favoriteIds
                    .map((id) => CAREERS_BY_ID[id]?.name)
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 3. Prochaines étapes du plan d'action */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <ListTodo className="w-4 h-4 text-[#2563EB]" />
              <span>Mes prochaines étapes</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('project')}
              className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
            >
              Gérer mon plan
            </button>
          </div>

          {activeCareer ? (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-600">
                Projet actif : <strong className="text-slate-900">{activeCareer.name}</strong> (
                {summary.actionDone} / {summary.actionTotal} actions terminées)
              </p>
              {nextActions.length === 0 ? (
                <p className="text-sm text-[#059669] font-medium">
                  Toutes les actions de ce plan sont terminées !
                </p>
              ) : (
                <ul className="space-y-2">
                  {nextActions.map((a) => (
                    <li
                      key={a.id}
                      className="text-xs sm:text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-800"
                    >
                      {a.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-600">
              Choisis un métier dans « Mon projet d’avenir » pour générer ton plan d’action en 4
              horizons.
            </p>
          )}
        </section>

        {/* 4. Formations favorites & Défis validés */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#2563EB]" />
              <span>Formations & compétences</span>
            </h2>
            <div className="flex gap-3 text-xs font-semibold text-[#2563EB]">
              <button type="button" onClick={() => onNavigate('formations')} className="hover:underline cursor-pointer">
                Formations
              </button>
              <button type="button" onClick={() => onNavigate('skills')} className="hover:underline cursor-pointer">
                Défis
              </button>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Voies de formation favorites ({favoriteFormations.length})
              </p>
              {favoriteFormations.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Enregistre tes voies préférées (CAP, BTS, BUT, Alternance…) dans l’onglet
                  Formations.
                </p>
              ) : (
                <p className="text-xs text-slate-800 font-medium">
                  {favoriteFormations.map((f) => f.title).join(' · ')}
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-500 mb-1 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-[#059669]" />
                <span>
                  Défis pratiques validés ({validatedChallenges.length} / {SKILL_CHALLENGES.length})
                </span>
              </p>
              {validatedChallenges.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Aucun défi validé pour le moment. Teste un exercice de 30 min dans le Laboratoire !
                </p>
              ) : (
                <ul className="space-y-1 text-xs text-slate-800">
                  {validatedChallenges.map((c) => (
                    <li key={c.id}>✓ {c.skillEarned}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* 5. CV & Candidatures */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#2563EB]" />
              <span>Stages, alternance & CV</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('experiences')}
              className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
            >
              Ouvrir l’espace Expériences
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-3.5">
              <p className="text-xs text-slate-500">Brouillon CV & Lettre</p>
              <p className="font-semibold text-slate-900 mt-0.5">
                {summary.hasCvDraft ? 'Complété' : 'À démarrer'}
              </p>
            </div>
            <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-3.5">
              <p className="text-xs text-slate-500">Candidatures suivies</p>
              <p className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                {companion.applications.length}
              </p>
            </div>
          </div>
        </section>

        {/* 6. Préparer un échange accompagnateur */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#2563EB]" />
              <span>Échanger avec un accompagnateur</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('mentor')}
              className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
            >
              Ouvrir l’espace
            </button>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Prépare un rendez-vous avec un professeur, un parent ou un(e) conseiller(ère) CIO /
            Mission Locale en choisissant exactement ce que tu souhaites partager.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('mentor')}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Préparer mon dossier de rendez-vous</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Tester un mini-défi</span>
            </button>
          </div>
        </section>
      </div>

      {/* 3 outils d'exploration terrain & passage à l'action */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <section className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#2563EB]" />
              <span>Simulateur d’hypothèses</span>
            </h2>
            <p className="text-xs text-slate-600">
              {summary.testedHypothesesCount > 0
                ? `${summary.testedHypothesesCount} métier${summary.testedHypothesesCount > 1 ? 's' : ''} testé${summary.testedHypothesesCount > 1 ? 's' : ''} librement (même hors RIASEC).`
                : 'Compare les chemins d’accès de n’importe quel métier sans t’enfermer.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('simulator')}
            className="min-h-[38px] self-start px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
          >
            Ouvrir le simulateur
          </button>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Défi des 30 jours</span>
            </h2>
            <p className="text-xs text-slate-600">
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {summary.thirtyDayDone} / 30
              </span>{' '}
              micro-actions réalisées pour passer de l’idée au terrain.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('thirty_days')}
            className="min-h-[38px] self-start px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
          >
            Continuer le défi
          </button>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#2563EB]" />
              <span>Rencontres avec les pros</span>
            </h2>
            <p className="text-xs text-slate-600">
              {(companion.encounters?.length ?? 0) > 0
                ? `${companion.encounters.length} démarche${companion.encounters.length > 1 ? 's' : ''} (entretien, JPO ou immersion) suivie${companion.encounters.length > 1 ? 's' : ''}.`
                : 'Prépare tes questions et organise une immersion ou visite JPO.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('encounters')}
            className="min-h-[38px] self-start px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer"
          >
            Ouvrir Rencontre pro
          </button>
        </section>
      </div>
    </div>
  );
}
