import { Career } from '../types/orientation';

export interface ProQuestionCategory {
  category: string;
  questions: string[];
}

export const PRO_QUESTION_BANK: ProQuestionCategory[] = [
  {
    category: 'Comprendre la journée réelle',
    questions: [
      'À quoi ressemble une journée type du matin jusqu’au soir ?',
      'Quelle part de votre temps passez-vous sur le terrain, avec des clients/usagers ou devant un écran ?',
      'Qu’est-ce qui vous plaît le plus dans ce métier aujourd’hui ?',
    ],
  },
  {
    category: 'Anticiper les difficultés sans tabou',
    questions: [
      'Quelles sont les contraintes ou les moments les plus fatigants du poste ?',
      'Qu’est-ce qui surprend le plus les jeunes qui débutent chez vous ?',
      'Comment gérez-vous la pression, les horaires ou les imprévus ?',
    ],
  },
  {
    category: 'Parcours, études et recrutement',
    questions: [
      'Quel parcours de formation avez-vous suivi, et y a-t-il d’autres chemins possibles aujourd’hui ?',
      'Regardez-vous plutôt les diplômes, l’alternance ou les expériences pratiques pour recruter un débutant ?',
      'Quelles qualités personnelles font la différence dans votre équipe ?',
    ],
  },
  {
    category: 'Passer à la rencontre ou à l’immersion',
    questions: [
      'Acceptez-vous parfois des stages d’observation, des mini-stages ou des immersions de quelques jours ?',
      'Si je veux me préparer dès cette année, quel petit projet ou apprentissage me conseillez-vous ?',
    ],
  },
];

export interface FieldDiscoveryFormat {
  id: string;
  title: string;
  targetAudience: string;
  howItWorks: string;
  checklist: string[];
  officialLabel: string;
  officialUrl: string;
}

export const FIELD_DISCOVERY_FORMATS: FieldDiscoveryFormat[] = [
  {
    id: 'immersion-pmsmp',
    title: 'Immersion professionnelle (PMSMP & stages d’observation)',
    targetAudience: 'Collégiens (3e), lycéens (2de), jeunes de 16–25 ans via Mission Locale ou France Travail',
    howItWorks:
      'Observer un vrai poste pendant 1 à 15 jours dans une entreprise ou association avec une convention officielle gratuite et une assurance incluse.',
    checklist: [
      'Au collège/lycée : demande une convention de stage à ton professeur principal.',
      'Hors scolarité (16–25 ans) : demande une PMSMP gratuite à ta Mission Locale ou France Travail.',
      'Note 3 questions précises avant le premier jour et remercie l’équipe à la fin.',
    ],
    officialLabel: 'Immersion Facile (portail officiel)',
    officialUrl: 'https://immersion-facile.beta.gouv.fr',
  },
  {
    id: 'jpo-salons',
    title: 'Journées Portes Ouvertes (JPO) & salons d’orientation',
    targetAudience: 'Tous âges (collège, lycée, post-Bac, réorientation)',
    howItWorks:
      'Visiter un lycée pro, CFA, IUT, université ou école entre janvier et avril pour voir les ateliers, parler aux élèves actuels et comprendre les attendus réels.',
    checklist: [
      'Demande aux étudiants présents ce qu’ils aiment et ce qu’ils trouvent difficile.',
      'Vérifie le nombre d’heures de pratique / stage et les débouchés des anciens élèves.',
      'Repars avec la date limite de candidature (Affelnet, Parcoursup, Mon Master ou CFA).',
    ],
    officialLabel: 'Calendrier & fiches sur ONISEP',
    officialUrl: 'https://www.onisep.fr',
  },
  {
    id: 'entreprises-locales',
    title: 'Découvrir des entreprises et artisans près de chez soi',
    targetAudience: 'Jeunes cherchant un stage, une alternance ou un court entretien métier',
    howItWorks:
      'Utiliser les cartes publiques d’entreprises qui recrutent en alternance (même sans offre affichée) et les réseaux locaux (CCI, CMA, associations).',
    checklist: [
      'Cherche par métier + ville sur La Bonne Alternance.',
      'Privilégie les PME, artisans ou structures publiques proches des transports en commun.',
      'Prépare ton message court de 5 lignes avant de contacter.',
    ],
    officialLabel: 'La Bonne Alternance (carte des entreprises)',
    officialUrl: 'https://labonnealternance.apprentissage.beta.gouv.fr',
  },
];

export function buildCustomQuestionsForCareer(career?: Career): string[] {
  if (!career) {
    return [
      'À quoi ressemble une semaine normale dans votre métier ?',
      'Quel conseil donneriez-vous à un jeune de mon âge qui hésite encore ?',
      'Quelle formation ou première expérience ouvre le mieux les portes aujourd’hui ?',
      'Est-il possible d’observer votre activité pendant 1 à 5 jours ?',
    ];
  }
  return [
    `Pour devenir ${career.name}, quelle est la tâche la plus importante de votre semaine ?`,
    `Dans le secteur ${career.sector}, quelle compétence manque le plus chez les débutants ?`,
    `Parmi les voies d’accès (${career.formationsFrance[0]}), laquelle recommandez-vous aujourd’hui ?`,
    career.constraints.alternanceFriendly
      ? `Prenez-vous des alternants ou stagiaires pour découvrir le métier de ${career.name} ?`
      : `Est-il possible de faire un court stage d’observation auprès d’un(e) ${career.name} ?`,
  ];
}
