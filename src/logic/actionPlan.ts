import { SKILL_CHALLENGES } from '../data/skillChallenges';
import { buildYoutubeSearchUrl, getCareerVideoQueries } from '../data/videoResources';
import {
  ActionItem,
  AnswersMap,
  Career,
  ChallengeProgress,
  CompanionState,
  SkillChallenge,
} from '../types/orientation';

export const DEFAULT_COMPANION_STATE: CompanionState = {
  projectCareerIds: [],
  activeProjectCareerId: null,
  favoriteFormationIds: [],
  actionPlansByCareer: {},
  applications: [],
  cvDraft: {
    targetCareerId: '',
    ageOrSituation: '',
    cityOrArea: '',
    targetTraining: '',
    selectedSkills: [],
    customSkills: '',
    realExperiences: '',
    availability: '',
    motivationReason: '',
  },
  challengeProgress: {},
  coachConsentGranted: false,
  coachMessages: [],
  mentorSharing: {
    isMinorUnder15: false,
    guardianConsentConfirmed: false,
    shareRiasec: true,
    shareProjects: true,
    shareActionPlan: true,
    shareChallenges: true,
    mentorNotes: '',
    completedGroupActivities: [],
  },
  testedHypothesisCareerIds: [],
  thirtyDayProgress: {},
  encounters: [],
  selectedProQuestions: [],
};

export function generatePersonalizedActionPlan(career: Career, answers: AnswersMap = {}): ActionItem[] {
  const situation = answers.q1 ?? 'lycee_gt';
  const prefersAlt = answers.q32 === 'alternance' || career.constraints.alternanceFriendly;
  const videoQueries = getCareerVideoQueries(career.id);
  const videoUrl = videoQueries[0]
    ? buildYoutubeSearchUrl(videoQueries[0])
    : buildYoutubeSearchUrl(`${career.name} une journée France`);

  const situationStep3Months =
    situation === 'college'
      ? {
          title: 'Échanger avec le professeur principal ou le CIO sur la suite après la 3e',
          description:
            'Repérer les lycées professionnels, CFA ou séries technologiques/générales adaptés près de chez toi et vérifier les dates Affelnet.',
          resourceLabel: 'Portail ONISEP Après la 3e',
          resourceUrl: 'https://www.onisep.fr/formation/apres-la-3e',
        }
      : situation === 'recherche'
      ? {
          title: 'Prendre rendez-vous avec ta Mission Locale ou France Travail',
          description:
            'Demander une immersion professionnelle (PMSMP) de quelques jours pour observer le métier en conditions réelles.',
          resourceLabel: 'Découvrir 1jeune1solution',
          resourceUrl: 'https://www.1jeune1solution.gouv.fr',
        }
      : {
          title: 'Participer à une journée portes ouvertes ou salon d’orientation',
          description:
            'Visiter au moins un établissement (lycée, IUT, CFA, université ou école) et poser tes questions aux étudiants et enseignants.',
          resourceLabel: 'Calendrier sur Parcoursup / Onisep',
          resourceUrl: 'https://www.parcoursup.gouv.fr',
        };

  const sixMonthAdmission =
    situation === 'college'
      ? {
          title: 'Demander un mini-stage ou stage d’observation dans ce secteur',
          description:
            'Contacter 3 à 5 structures locales pour découvrir l’environnement réel et confirmer ton intérêt.',
          resourceLabel: 'Immersion / 1jeune1solution',
          resourceUrl: 'https://www.1jeune1solution.gouv.fr',
        }
      : prefersAlt
      ? {
          title: 'Rechercher une entreprise pour une alternance ou un stage',
          description:
            'Préparer ton CV honnête, cibler 10 entreprises locales sur La Bonne Alternance et envoyer tes premières candidatures.',
          resourceLabel: 'La Bonne Alternance',
          resourceUrl: 'https://labonnealternance.apprentissage.beta.gouv.fr',
        }
      : {
          title: 'Déposer tes candidatures et rechercher un stage ou une immersion',
          description:
            'Finaliser tes vœux (Parcoursup, Mon Master ou candidature directe) et chercher un premier contact terrain.',
          resourceLabel: 'Parcoursup / Mon Master',
          resourceUrl:
            career.studyLevel === 'long'
              ? 'https://www.monmaster.gouv.fr'
              : 'https://www.parcoursup.gouv.fr',
        };

  const matchingChallenge =
    SKILL_CHALLENGES.find((c) => c.relatedCareerIds.includes(career.id)) ?? SKILL_CHALLENGES[0];

  const baseId = `${career.id}-plan`;

  return [
    {
      id: `${baseId}-s1`,
      careerId: career.id,
      timeframe: 'semaine',
      title: `Découvrir les missions concrètes du métier de ${career.name}`,
      description: `Lire la fiche approfondie (« Une journée dans la peau de… ») et noter ce qui t’attire ou te questionne.`,
      status: 'a_faire',
      notes: '',
    },
    {
      id: `${baseId}-s2`,
      careerId: career.id,
      timeframe: 'semaine',
      title: 'Regarder deux vidéos professionnelles de terrain',
      description: `Observer la vraie ambiance du métier sur Onisep TV, Parcours Métiers, France Travail ou Lumni.`,
      status: 'a_faire',
      resourceLabel: 'Rechercher des vidéos sur YouTube',
      resourceUrl: videoUrl,
      notes: '',
    },
    {
      id: `${baseId}-s3`,
      careerId: career.id,
      timeframe: 'semaine',
      title: 'Identifier trois formations possibles en France',
      description: `Explorer les voies d’accès (${career.formationsFrance[0]}) sans oublier les alternatives courtes, classiques ou en alternance.`,
      status: 'a_faire',
      resourceLabel: 'Vérifier sur ONISEP',
      resourceUrl: 'https://www.onisep.fr',
      notes: '',
    },
    {
      id: `${baseId}-m1`,
      careerId: career.id,
      timeframe: 'mois',
      title: 'Comparer les formations et leurs conditions d’admission',
      description: `Vérifier la durée des études (${career.studyLevelLabel}), les attendus et les passerelles possibles.`,
      status: 'a_faire',
      resourceLabel: 'Vérifier les diplômes (France Compétences)',
      resourceUrl: 'https://www.francecompetences.fr/recherche_certificationprofessionnelle/',
      notes: '',
    },
    {
      id: `${baseId}-m2`,
      careerId: career.id,
      timeframe: 'mois',
      title: `Réaliser un premier mini-défi pratique (${matchingChallenge.domain})`,
      description: `Tester tes goûts en pratique avec le défi « ${matchingChallenge.title} » dans le Laboratoire de compétences.`,
      status: 'a_faire',
      notes: '',
    },
    {
      id: `${baseId}-m3`,
      careerId: career.id,
      timeframe: 'mois',
      title: 'Identifier les établissements proches de chez toi',
      description: `Repérer les lycées, CFA, IUT, universités ou écoles reconnues dans ta région via les portails officiels.`,
      status: 'a_faire',
      resourceLabel: 'Annuaire régional Carif-Oref',
      resourceUrl: 'https://www.intercariforef.org/formations/rechercher-une-formation.html',
      notes: '',
    },
    {
      id: `${baseId}-t1`,
      careerId: career.id,
      timeframe: 'trois_mois',
      title: situationStep3Months.title,
      description: situationStep3Months.description,
      status: 'a_faire',
      resourceLabel: situationStep3Months.resourceLabel,
      resourceUrl: situationStep3Months.resourceUrl,
      notes: '',
    },
    {
      id: `${baseId}-t2`,
      careerId: career.id,
      timeframe: 'trois_mois',
      title: 'Contacter un établissement ou un professionnel du secteur',
      description: `Préparer 3 questions simples (journée type, difficultés réelles, conseils pour débuter) grâce à l’espace Expériences.`,
      status: 'a_faire',
      notes: '',
    },
    {
      id: `${baseId}-t3`,
      careerId: career.id,
      timeframe: 'trois_mois',
      title: 'Préparer ton CV honnête et tes arguments de motivation',
      description: `Valoriser tes vraies expériences (école, bénévolat, sport, projets persos) sans rien inventer.`,
      status: 'a_faire',
      notes: '',
    },
    {
      id: `${baseId}-x1`,
      careerId: career.id,
      timeframe: 'six_mois',
      title: sixMonthAdmission.title,
      description: sixMonthAdmission.description,
      status: 'a_faire',
      resourceLabel: sixMonthAdmission.resourceLabel,
      resourceUrl: sixMonthAdmission.resourceUrl,
      notes: '',
    },
    {
      id: `${baseId}-x2`,
      careerId: career.id,
      timeframe: 'six_mois',
      title: 'Faire le point sur tes progrès et ajuster si besoin',
      description: `Relire tes notes, comparer avec un 2e métier ou demander l’avis d’un(e) conseiller(ère) au CIO / Mission Locale.`,
      status: 'a_faire',
      notes: '',
    },
  ];
}

export function canValidateChallenge(
  challenge: SkillChallenge,
  progress?: ChallengeProgress
): { valid: boolean; reason?: string } {
  if (!progress) {
    return {
      valid: false,
      reason: 'Coche d’abord les critères d’autoévaluation et décris ce que tu as concrètement réalisé.',
    };
  }
  const allChecked =
    challenge.selfEvaluationQuestions.length > 0 &&
    challenge.selfEvaluationQuestions.every((_, idx) => Boolean(progress.checkedCriteria[idx]));
  if (!allChecked) {
    return {
      valid: false,
      reason: 'Coche tous les critères d’autoévaluation après avoir réellement fait l’exercice.',
    };
  }
  if (progress.reflectionText.trim().length < 15) {
    return {
      valid: false,
      reason: 'Décris en au moins 15 caractères ce que tu as réalisé ou appris pour valider la compétence.',
    };
  }
  return { valid: true };
}

export interface GlobalProgressSummary {
  hasOrientationResult: boolean;
  projectsCount: number;
  favoritesCount: number;
  favoriteFormationsCount: number;
  actionTotal: number;
  actionDone: number;
  challengesValidated: number;
  totalChallenges: number;
  applicationsCount: number;
  hasCvDraft: boolean;
  thirtyDayDone: number;
  encountersDoneOrPlanned: number;
  testedHypothesesCount: number;
  concreteActionsCount: number;
  completionPercent: number;
}

export function computeGlobalProgressSummary(
  hasResult: boolean,
  favoriteIds: string[],
  companion: CompanionState
): GlobalProgressSummary {
  const allActions = Object.values(companion.actionPlansByCareer).flat();
  const actionDone = allActions.filter((a) => a.status === 'terminee').length;
  const challengesValidated = Object.values(companion.challengeProgress).filter(
    (p) => p.status === 'valide'
  ).length;
  const hasCvDraft = Boolean(
    companion.cvDraft.targetCareerId &&
      (companion.cvDraft.realExperiences.trim() ||
        companion.cvDraft.selectedSkills.length > 0 ||
        companion.cvDraft.customSkills.trim())
  );

  const thirtyDayDone = Object.values(companion.thirtyDayProgress ?? {}).filter(
    (d) => d.completed
  ).length;
  const encountersList = companion.encounters ?? [];
  const encountersDoneOrPlanned = encountersList.filter(
    (e) => e.status === 'planifie' || e.status === 'realise'
  ).length;
  const testedHypothesesCount = (companion.testedHypothesisCareerIds ?? []).length;

  // Indicateur central CapAvenir : nombre total de démarches concrètes réalisées
  const concreteActionsCount =
    actionDone +
    challengesValidated +
    thirtyDayDone +
    encountersDoneOrPlanned +
    companion.applications.length +
    (hasCvDraft ? 1 : 0);

  // 7 grandes étapes concrètes d'avancement global
  let milestonesDone = 0;
  if (hasResult || testedHypothesesCount > 0) milestonesDone += 1;
  if (companion.projectCareerIds.length > 0) milestonesDone += 1;
  if (companion.favoriteFormationIds.length > 0) milestonesDone += 1;
  if (actionDone > 0) milestonesDone += 1;
  if (challengesValidated > 0 || thirtyDayDone > 0) milestonesDone += 1;
  if (encountersList.length > 0) milestonesDone += 1;
  if (hasCvDraft || companion.applications.length > 0) milestonesDone += 1;

  return {
    hasOrientationResult: hasResult,
    projectsCount: companion.projectCareerIds.length,
    favoritesCount: favoriteIds.length,
    favoriteFormationsCount: companion.favoriteFormationIds.length,
    actionTotal: allActions.length,
    actionDone,
    challengesValidated,
    totalChallenges: SKILL_CHALLENGES.length,
    applicationsCount: companion.applications.length,
    hasCvDraft,
    thirtyDayDone,
    encountersDoneOrPlanned,
    testedHypothesesCount,
    concreteActionsCount,
    completionPercent: Math.round((milestonesDone / 7) * 100),
  };
}

