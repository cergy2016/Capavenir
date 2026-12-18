export type RiasecFamily = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export type QuestionCategory = 'Profil' | 'RIASEC' | 'Compétences' | 'Contraintes';

export type StudyLevelPref = 'court' | 'intermediaire' | 'long' | 'indecis';
export type MobilityPref = 'local' | 'regional' | 'national' | 'indecis';
export type PriorityPref = 'utile' | 'salaire' | 'creativite' | 'terrain' | 'equilibre' | 'indecis';
export type LearningStylePref = 'alternance' | 'mixte' | 'theorie' | 'indecis';
export type PhysicalPref = 'terrain' | 'bureau' | 'mixte' | 'indecis';
export type SchedulePref = 'classique' | 'decales' | 'flexible' | 'indecis';
export type TeamPref = 'equipe' | 'autonome' | 'mixte' | 'indecis';
export type SalaryPref = 'stable' | 'confortable' | 'eleve' | 'indecis';
export type DigitalComfort = 'eleve' | 'courant' | 'terrain' | 'indecis';

export interface QuestionOption {
  id: string;
  label: string;
  /** Weight in RIASEC scoring (0-4 for standard 5-point scale, or family boosts for competencies) */
  riasecWeight?: number;
  familyBoosts?: Partial<Record<RiasecFamily, number>>;
  /** Semantic value used for profile & constraint matching */
  traitValue?: string;
  weightDescription: string;
}

export interface Question {
  number: number; // 1 to 36
  id: string;
  category: QuestionCategory;
  riasecFamily?: RiasecFamily;
  prompt: string;
  helperText?: string;
  options: QuestionOption[];
}

export type AnswersMap = Record<string, string>; // questionId -> optionId

export type RiasecScores = Record<RiasecFamily, number>; // 0 to 20 per family

export type PathwayCategory = 'rapide' | 'formation' | 'emergent';

export type CareerCategoryId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L'
  | 'M';

export type QualificationLevel = 'infra_bac' | 'bac' | 'bac_2_3' | 'bac_5_plus';
export type SectorType = 'public' | 'prive' | 'mixte';

export interface Career {
  id: string;
  name: string;
  sector: string;
  categoryId?: CareerCategoryId;
  category?: string;
  riasecCodes: [RiasecFamily, RiasecFamily, RiasecFamily?];
  pathwayCategory: PathwayCategory;
  shortTagline: string;
  missions: string[];
  formationsFrance: string[];
  studyLevel: 'court' | 'intermediaire' | 'long';
  studyLevelLabel: string;
  qualificationLevel?: QualificationLevel;
  accessibleAfter3e?: boolean;
  sectorType?: SectorType;
  regulatedProfession?: boolean;
  concoursRequired?: boolean;
  salaryRange: {
    minNet: number;
    maxNet: number;
    label: string;
  };
  grossSalary?: {
    beginner: string;
    experienced: string;
    notes: string;
  };
  outlook: string;
  alternatives: string[];
  requiredSkills?: string[];
  personalQualities?: string[];
  workEnvironment?: string[];
  typicalDay?: string;
  typicalDaySlots?: {
    period: 'Matin' | 'Mi-journée' | 'Après-midi';
    activity: string;
  }[];
  accessRequirements?: string[];
  employment?: {
    sectors: string[];
    jobOpportunities: string;
    careerProgression: string[];
  };
  advantages?: string[];
  constraintsList?: string[];
  officialResources?: { label: string; url: string }[];
  videoSearchQuery?: string;
  constraints: {
    alternanceFriendly: boolean;
    physicalLevel: 'terrain' | 'bureau' | 'mixte';
    shiftWork: boolean;
    teamMode: 'equipe' | 'autonome' | 'mixte';
    mobilityNeeded: boolean;
    digitalLevel: 'high' | 'medium' | 'low';
  };
}

export interface CareerMatch {
  career: Career;
  compatibilityScore: number; // 0 to 100
  riasecMatchScore: number; // 0 to 100
  constraintMatchScore: number; // 0 to 100
  whyItFits: string;
  matchedDimensions: RiasecFamily[];
}

export interface RiasecProfileInfo {
  code: string; // e.g. "S-A-E"
  compactCode: string; // e.g. "SAE"
  topThree: [RiasecFamily, RiasecFamily, RiasecFamily];
  personalizedTitle: string;
  summary: string;
  strengths: string[];
  isBalanced: boolean;
  balancedMessage?: string;
}

export interface StudentIdentity {
  lastName: string;
  firstName: string;
  birthDate: string; // YYYY-MM-DD
  schoolLevel: string;
  email: string;
}

export interface OrientationResult {
  completedAt: string;
  scores: RiasecScores;
  profile: RiasecProfileInfo;
  recommendations: CareerMatch[]; // top 20 sorted
  pathwayPicks: {
    rapide: CareerMatch;
    formation: CareerMatch;
    emergent: CareerMatch;
  };
}

export type FormationPathwayId =
  | 'cap'
  | 'bac_pro'
  | 'bac_gt'
  | 'bts'
  | 'but'
  | 'licence'
  | 'licence_pro'
  | 'master'
  | 'ecole_specialisee'
  | 'apprentissage'
  | 'reconversion';

export interface FormationPathwayInfo {
  id: FormationPathwayId;
  title: string;
  shortTitle: string;
  levelLabel: string;
  duration: string;
  admission: string;
  alternanceInfo: string;
  establishments: string;
  passerelles: string[];
  poursuites: string[];
  description: string;
  officialLinkLabel: string;
  officialUrl: string;
}

export interface CareerTrainingTrack {
  id: string;
  paceLabel: 'Parcours court' | 'Parcours classique' | 'Parcours long';
  pathwayIds: FormationPathwayId[];
  steps: {
    stage: 'Aujourd’hui' | 'Formation' | 'Diplôme' | 'Première expérience' | 'Métier';
    title: string;
    detail: string;
  }[];
  alternancePossible: boolean;
  admissionSummary: string;
  establishmentsSummary: string;
  passerellesSummary: string;
}

export interface OfficialResource {
  id: string;
  name: string;
  category: 'Orientation & Formations' | 'Admission & Diplômes' | 'Stages, Alternance & Emploi' | 'Vie pratique & Régions';
  description: string;
  usefulFor: string;
  url: string;
  verifiedSource: string;
  verifiedDate: string;
}

export interface CareerDeepProfile {
  typicalDayTitle: string;
  typicalDaySlots: {
    period: 'Matin' | 'Mi-journée' | 'Après-midi';
    activity: string;
  }[];
  toolsUsed: string[];
  workEnvironment: string;
  qualitiesNeeded: string[];
  technicalSkills: string[];
  advantages: string[];
  difficulties: string[];
  physicalAndScheduleConstraints: string;
  evolutionPaths: string[];
  salarySourceNote: string;
  employmentOutlookNote: string;
}

export type ActionTimeframe = 'semaine' | 'mois' | 'trois_mois' | 'six_mois';
export type ActionStatus = 'a_faire' | 'en_cours' | 'terminee';

export interface ActionItem {
  id: string;
  careerId: string;
  timeframe: ActionTimeframe;
  title: string;
  description: string;
  dueDate?: string;
  status: ActionStatus;
  resourceLabel?: string;
  resourceUrl?: string;
  notes: string;
  isCustom?: boolean;
}

export type ApplicationType = 'stage' | 'alternance' | 'emploi';
export type ApplicationStatus = 'a_contacter' | 'envoyee' | 'entretien' | 'reponse';

export interface ApplicationEntry {
  id: string;
  company: string;
  sector: string;
  type: ApplicationType;
  status: ApplicationStatus;
  date: string;
  notes: string;
}

export interface CvDraft {
  targetCareerId: string;
  ageOrSituation: string;
  cityOrArea: string;
  targetTraining: string;
  selectedSkills: string[];
  customSkills: string;
  realExperiences: string;
  availability: string;
  motivationReason: string;
}

export type SkillDomain =
  | 'Informatique'
  | 'Design'
  | 'Mécanique'
  | 'Commerce'
  | 'Santé'
  | 'Environnement'
  | 'Enseignement';

export interface SkillChallenge {
  id: string;
  domain: SkillDomain;
  title: string;
  durationLabel: string;
  objective: string;
  explanation: string;
  steps: string[];
  materials: string[];
  expectedResult: string;
  selfEvaluationQuestions: string[];
  skillEarned: string;
  relatedCareerIds: string[];
}

export interface ChallengeProgress {
  status: 'non_commence' | 'en_cours' | 'valide';
  reflectionText: string;
  checkedCriteria: boolean[];
  validatedAt?: string;
}

export interface CoachMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface MentorSharingSettings {
  isMinorUnder15: boolean;
  guardianConsentConfirmed: boolean;
  shareRiasec: boolean;
  shareProjects: boolean;
  shareActionPlan: boolean;
  shareChallenges: boolean;
  mentorNotes: string;
  completedGroupActivities: string[];
}

export type StartingSituationId = 'college' | 'lycee_gt' | 'lycee_pro' | 'etudiant' | 'recherche';

export interface CareerSimulationOption {
  id: string;
  label: string;
  duration: string;
  formations: string[];
  accessCondition: string;
  alternanceAndPay: string;
  alternatives: string[];
  firstConcreteStep: string;
}

export interface ThirtyDayChallengeDay {
  day: number;
  week: 1 | 2 | 3 | 4;
  category: 'observer' | 'tester' | 'terrain' | 'passer_action';
  title: string;
  action: string;
  durationMinutes: number;
  deliverable: string;
}

export interface ThirtyDayProgressEntry {
  completed: boolean;
  discoveryNote: string;
  completedAt?: string;
}

export type EncounterKind = 'entretien_pro' | 'immersion' | 'portes_ouvertes' | 'entreprise';
export type EncounterStatus = 'a_preparer' | 'planifie' | 'realise';

export interface ProfessionalEncounterEntry {
  id: string;
  kind: EncounterKind;
  title: string;
  organization: string;
  date: string;
  questionsPrepared: string[];
  takeawayNotes: string;
  status: EncounterStatus;
}

export interface CompanionState {
  projectCareerIds: string[];
  activeProjectCareerId: string | null;
  favoriteFormationIds: FormationPathwayId[];
  actionPlansByCareer: Record<string, ActionItem[]>;
  applications: ApplicationEntry[];
  cvDraft: CvDraft;
  challengeProgress: Record<string, ChallengeProgress>;
  coachConsentGranted: boolean;
  coachMessages: CoachMessage[];
  mentorSharing: MentorSharingSettings;
  testedHypothesisCareerIds: string[];
  thirtyDayProgress: Record<number, ThirtyDayProgressEntry>;
  encounters: ProfessionalEncounterEntry[];
  selectedProQuestions: string[];
}


