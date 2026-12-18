import {
  Career,
  CareerCategoryId,
  PathwayCategory,
  QualificationLevel,
  RiasecFamily,
  SectorType,
} from '../types/orientation';

export interface CareerCategoryMeta {
  id: CareerCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export const CAREER_CATEGORIES: CareerCategoryMeta[] = [
  {
    id: 'A',
    label: 'Artisanat, métiers manuels & métiers d’art',
    shortLabel: 'Artisanat & Métiers d’art',
    description: 'Savoir-faire manuels, fabrication, restauration et création de pièces uniques.',
  },
  {
    id: 'B',
    label: 'Hôtellerie, restauration & alimentation',
    shortLabel: 'Hôtellerie & Alimentation',
    description: 'Métiers de bouche, cuisine, service en salle, accueil hôtelier et gastronomie.',
  },
  {
    id: 'C',
    label: 'Bâtiment, travaux publics & architecture',
    shortLabel: 'BTP & Architecture',
    description: 'Construction, gros œuvre, second œuvre, génie civil, conception et urbanisme.',
  },
  {
    id: 'D',
    label: 'Santé & paramédical',
    shortLabel: 'Santé & Paramédical',
    description: 'Soins, rééducation, appareillage médical, pharmacie, médecine et santé animale.',
  },
  {
    id: 'E',
    label: 'Social, éducation, enfance & sport',
    shortLabel: 'Social, Éducation & Sport',
    description: 'Accompagnement social, enseignement, petite enfance, animation et encadrement sportif.',
  },
  {
    id: 'F',
    label: 'Agriculture, forêt, environnement & énergie',
    shortLabel: 'Nature, Écologie & Énergie',
    description: 'Production agricole, forêt, protection de la biodiversité, eau et transition énergétique.',
  },
  {
    id: 'G',
    label: 'Numérique, informatique, data & cybersécurité',
    shortLabel: 'Numérique, Data & Cyber',
    description: 'Développement logiciel, réseaux, cloud, données, intelligence artificielle et cybersécurité.',
  },
  {
    id: 'H',
    label: 'Transport, logistique & mobilité',
    shortLabel: 'Transport & Logistique',
    description: 'Conduite routière, ferroviaire, aérienne et maritime, entrepôts et chaîne logistique.',
  },
  {
    id: 'I',
    label: 'Commerce, vente, marketing & entrepreneuriat',
    shortLabel: 'Commerce & Marketing',
    description: 'Relation client, vente, e-commerce, marketing, banque-assurance et immobilier.',
  },
  {
    id: 'J',
    label: 'Gestion, finance, RH & droit',
    shortLabel: 'Gestion, Finance & Droit',
    description: 'Comptabilité, audit, paie, ressources humaines, conseil juridique et justice.',
  },
  {
    id: 'K',
    label: 'Communication, médias, création & spectacle',
    shortLabel: 'Médias, Création & Spectacle',
    description: 'Audiovisuel, journalisme, édition, design, arts vivants et événementiel.',
  },
  {
    id: 'L',
    label: 'Beauté, bien-être, tourisme & services',
    shortLabel: 'Beauté, Tourisme & Services',
    description: 'Coiffure, esthétique, bien-être, tourisme, services à la personne et proximité.',
  },
  {
    id: 'M',
    label: 'Sécurité, défense, fonction publique & industrie',
    shortLabel: 'Sécurité, Public & Industrie',
    description: 'Secours, forces de l’ordre, défense, administration publique et production industrielle.',
  },
];

export const CAREER_CATEGORIES_BY_ID: Record<CareerCategoryId, CareerCategoryMeta> =
  CAREER_CATEGORIES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<CareerCategoryId, CareerCategoryMeta>
  );

export const EXISTING_64_CATEGORY_MAP: Record<string, CareerCategoryId> = {
  'menuisier-ebeniste': 'A',

  boulanger: 'B',
  cuisinier: 'B',
  'patissier-chocolatier': 'B',

  electricien: 'C',
  architecte: 'C',
  'conducteur-travaux': 'C',
  'artisan-batiment': 'C',
  'plombier-chauffagiste': 'C',
  'geometre-topographe': 'C',

  infirmier: 'D',
  'auxiliaire-puericulture': 'D',
  veterinaire: 'D',
  'aide-soignant': 'D',
  kinesitherapeute: 'D',
  'preparateur-pharmacie': 'D',
  dieteticien: 'D',
  psychologue: 'D',
  pharmacien: 'D',
  'sage-femme': 'D',

  'educateur-specialise': 'E',
  professeur: 'E',
  'assistant-social': 'E',
  'moniteur-educateur': 'E',
  'coach-sportif': 'E',
  'animateur-socioculturel': 'E',

  'jardinier-paysagiste': 'F',
  'technicien-energies-renouvelables': 'F',
  'ingenieur-environnement': 'F',
  'agriculteur-agroecologue': 'F',

  'developpeur-web': 'G',
  'data-analyst': 'G',
  'developpeur-jeux-video': 'G',
  'designer-ux-ui': 'G',
  'analyste-cybersecurite': 'G',
  'data-scientist-ia': 'G',

  'mecanicien-auto': 'H',
  'conducteur-train': 'H',
  'pilote-drone': 'H',
  logisticien: 'H',

  'agent-immobilier': 'I',
  entrepreneur: 'I',
  'vendeur-magasin': 'I',
  'conseiller-commercial-auto': 'I',

  comptable: 'J',
  avocat: 'J',
  'expert-comptable': 'J',
  'ressources-humaines': 'J',
  'clerc-notaire': 'J',

  graphiste: 'K',
  'community-manager': 'K',
  'charge-communication': 'K',
  journaliste: 'K',
  'monteur-video': 'K',
  'technicien-son-lumiere': 'K',
  'traducteur-interprete': 'K',

  coiffeur: 'L',
  'agent-voyage': 'L',
  'receptionniste-hotel': 'L',
  estheticien: 'L',

  'technicien-maintenance': 'M',
  'agent-securite': 'M',
  'sapeur-pompier': 'M',
  'technicien-aeronautique': 'M',
};

export interface CompactCareerInput {
  id: string;
  name: string;
  categoryId: CareerCategoryId;
  sector?: string;
  riasecCodes: [RiasecFamily, RiasecFamily, RiasecFamily?];
  pathwayCategory: PathwayCategory;
  shortTagline: string;
  missions: [string, string, string];
  formationsFrance: string[];
  studyLevel: 'court' | 'intermediaire' | 'long';
  studyLevelLabel: string;
  qualificationLevel: QualificationLevel;
  accessibleAfter3e: boolean;
  sectorType: SectorType;
  regulatedProfession?: boolean;
  concoursRequired?: boolean;
  minNet: number;
  maxNet: number;
  grossBeginner: string;
  grossExperienced: string;
  salaryNotes?: string;
  outlook: string;
  alternatives: string[];
  requiredSkills: string[];
  personalQualities: string[];
  workEnvironment: string[];
  typicalDaySlots: [string, string, string];
  accessRequirements: string[];
  employmentSectors: string[];
  careerProgression: string[];
  advantages: string[];
  constraintsList: string[];
  videoSearchQuery: string;
  officialResources?: { label: string; url: string }[];
  alternanceFriendly: boolean;
  physicalLevel: 'terrain' | 'bureau' | 'mixte';
  shiftWork: boolean;
  teamMode: 'equipe' | 'autonome' | 'mixte';
  mobilityNeeded?: boolean;
  digitalLevel: 'high' | 'medium' | 'low';
}

function formatEuroRange(minNet: number, maxNet: number): string {
  const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${fmt(minNet)} € – ${fmt(maxNet)} € net / mois`;
}

export function buildOfficialLinksForCareer(
  name: string,
  options?: { parcoursup?: boolean; alternance?: boolean; servicePublic?: boolean; rncp?: boolean }
): { label: string; url: string }[] {
  const q = encodeURIComponent(name);
  const links: { label: string; url: string }[] = [
    {
      label: `Fiche métier & formations sur Onisep.fr`,
      url: `https://www.onisep.fr/recherche?text=${q}`,
    },
    {
      label: `Offres et tendances emploi sur France Travail`,
      url: `https://candidat.francetravail.fr/metierscope/`,
    },
  ];
  if (options?.rncp !== false) {
    links.push({
      label: `Certifications officielles sur France Compétences (RNCP)`,
      url: `https://www.francecompetences.fr/recherche_certificationprofessionnelle/`,
    });
  }
  if (options?.parcoursup) {
    links.push({
      label: `Rechercher les formations sur Parcoursup.gouv.fr`,
      url: `https://www.parcoursup.gouv.fr/`,
    });
  }
  if (options?.alternance) {
    links.push({
      label: `Trouver un contrat sur La Bonne Alternance`,
      url: `https://labonnealternance.apprentissage.beta.gouv.fr/`,
    });
  }
  if (options?.servicePublic) {
    links.push({
      label: `Conditions réglementaires sur Service-Public.fr`,
      url: `https://www.service-public.fr/`,
    });
  }
  links.push({
    label: `Guides jeunes et démarches sur CIDJ.com`,
    url: `https://www.cidj.com/`,
  });
  return links.slice(0, 4);
}

export function createRichCareer(input: CompactCareerInput): Career {
  const catMeta = CAREER_CATEGORIES_BY_ID[input.categoryId];
  return {
    id: input.id,
    name: input.name,
    sector: input.sector ?? catMeta.shortLabel,
    categoryId: input.categoryId,
    category: catMeta.label,
    riasecCodes: input.riasecCodes,
    pathwayCategory: input.pathwayCategory,
    shortTagline: input.shortTagline,
    missions: input.missions,
    formationsFrance: input.formationsFrance,
    studyLevel: input.studyLevel,
    studyLevelLabel: input.studyLevelLabel,
    qualificationLevel: input.qualificationLevel,
    accessibleAfter3e: input.accessibleAfter3e,
    sectorType: input.sectorType,
    regulatedProfession: Boolean(input.regulatedProfession),
    concoursRequired: Boolean(input.concoursRequired),
    salaryRange: {
      minNet: input.minNet,
      maxNet: input.maxNet,
      label: formatEuroRange(input.minNet, input.maxNet),
    },
    grossSalary: {
      beginner: input.grossBeginner,
      experienced: input.grossExperienced,
      notes:
        input.salaryNotes ??
        'Fourchette brute mensuelle indicative en France (repères 2024–2025 Onisep / France Travail / conventions collectives, variable selon région et statut).',
    },
    outlook: input.outlook,
    alternatives: input.alternatives,
    requiredSkills: input.requiredSkills,
    personalQualities: input.personalQualities,
    workEnvironment: input.workEnvironment,
    typicalDay: `${input.typicalDaySlots[0]} ${input.typicalDaySlots[1]} ${input.typicalDaySlots[2]}`,
    typicalDaySlots: [
      { period: 'Matin', activity: input.typicalDaySlots[0] },
      { period: 'Mi-journée', activity: input.typicalDaySlots[1] },
      { period: 'Après-midi', activity: input.typicalDaySlots[2] },
    ],
    accessRequirements: input.accessRequirements,
    employment: {
      sectors: input.employmentSectors,
      jobOpportunities: input.outlook,
      careerProgression: input.careerProgression,
    },
    advantages: input.advantages,
    constraintsList: input.constraintsList,
    officialResources:
      input.officialResources ??
      buildOfficialLinksForCareer(input.name, {
        parcoursup: input.studyLevel !== 'court',
        alternance: input.alternanceFriendly,
        servicePublic: Boolean(input.regulatedProfession || input.concoursRequired),
      }),
    videoSearchQuery: input.videoSearchQuery,
    constraints: {
      alternanceFriendly: input.alternanceFriendly,
      physicalLevel: input.physicalLevel,
      shiftWork: input.shiftWork,
      teamMode: input.teamMode,
      mobilityNeeded: Boolean(input.mobilityNeeded),
      digitalLevel: input.digitalLevel,
    },
  };
}
