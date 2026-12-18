import { CAREERS } from './careers';
import { CareerCategoryId } from '../types/orientation';

export interface TrustedVideoChannel {
  id: string;
  name: string;
  whyWatch: string;
  searchQuery: string;
}

export interface CareerVideoResource {
  sectorLabel: string;
  queries: string[];
}

export function buildYoutubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export const TRUSTED_VIDEO_CHANNELS: TrustedVideoChannel[] = [
  {
    id: 'onisep-tv',
    name: 'Onisep TV',
    whyWatch: 'Portraits de métiers, journées types, parcours et explications concrètes.',
    searchQuery: 'Onisep TV portrait métier',
  },
  {
    id: 'france-travail',
    name: 'France Travail',
    whyWatch: 'Immersions réelles, notamment BTP, hôtellerie-restauration, logistique et transport.',
    searchQuery: 'France Travail immersion métier',
  },
  {
    id: 'parcours-metiers',
    name: 'Parcours Métiers',
    whyWatch: 'Plus de 13 000 vidéos de découverte de métiers, avec des films d’immersion.',
    searchQuery: 'Parcours Métiers découverte métier',
  },
  {
    id: 'maintenant-jaime-le-lundi',
    name: 'Maintenant j’aime le lundi',
    whyWatch:
      'Des youtubeurs testent un métier pendant une journée : très bon pour ressentir l’ambiance réelle.',
    searchQuery: 'Maintenant j aime le lundi métier',
  },
  {
    id: 'lumni',
    name: 'Lumni',
    whyWatch: 'Vidéos pédagogiques courtes pour comprendre les bases de nombreux métiers.',
    searchQuery: 'Lumni découverte métier',
  },
  {
    id: 'metiers-immersion-360',
    name: 'Métiers en immersion 360°',
    whyWatch: 'Format immersif à 360°, utile pour se projeter physiquement dans un poste.',
    searchQuery: 'Métiers en immersion 360 France',
  },
];

const BASE_CAREER_VIDEO_RESOURCES: Record<string, CareerVideoResource> = {
  // Santé et social
  infirmier: {
    sectorLabel: 'Santé et social',
    queries: [
      'Une journée avec une infirmière hospitalière France',
      'Onisep TV infirmière en maternité',
      'infirmier santé scolaire Onisep',
    ],
  },
  'auxiliaire-puericulture': {
    sectorLabel: 'Santé et social',
    queries: [
      'Journée auxiliaire de puériculture crèche France',
      'métiers petite enfance auxiliaire de puériculture Onisep',
    ],
  },
  'aide-soignant': {
    sectorLabel: 'Santé et social',
    queries: [
      'Aide-soignant à l’hôpital Onisep TV',
      'aide-soignante à domicile Onisep TV',
    ],
  },
  kinesitherapeute: {
    sectorLabel: 'Santé et social',
    queries: [
      'Masseur-kinésithérapeute pédiatrie Onisep TV',
      'une journée kinésithérapeute cabinet France',
    ],
  },
  'educateur-specialise': {
    sectorLabel: 'Santé et social',
    queries: [
      'Une journée de la vie d’une éducatrice spécialisée Parcours Métiers',
      'éducatrice spécialisée enfance Onisep TV',
    ],
  },
  'assistant-social': {
    sectorLabel: 'Santé et social',
    queries: [
      'Une journée assistante sociale France',
      'travailleur social immersion France Travail',
    ],
  },
  veterinaire: {
    sectorLabel: 'Santé et social',
    queries: [
      'Vétérinaire au cœur du métier Parcours Métiers',
      'une journée vétérinaire clinique France',
    ],
  },

  // Numérique, design et communication
  'developpeur-web': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Développeur web une journée France',
      'Thomas développeur web Osez mon métier',
      'développeuse back end Dans mon job Onisep',
    ],
  },
  'data-analyst': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Une journée data analyst France',
      'data analyst missions quotidiennes témoignage France',
    ],
  },
  'developpeur-jeux-video': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'C’est quoi le métier de concepteur de jeu vidéo Onisep',
      'game developer une journée studio français',
    ],
  },
  graphiste: {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Graphiste une journée agence France',
      'graphiste freelance quotidien France',
    ],
  },
  'designer-ux-ui': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'UX designer une journée France',
      'UI designer portfolio process France',
    ],
  },
  'community-manager': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Community manager une journée agence France',
      'community manager missions réseaux sociaux France',
    ],
  },
  'charge-communication': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Chargé de communication une journée entreprise France',
      'responsable communication témoignage France',
    ],
  },
  journaliste: {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Journaliste reporter d’images JRI Onisep TV',
      'journaliste une journée rédaction France',
    ],
  },

  // Commerce, immobilier et gestion
  comptable: {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Comptable une journée cabinet France',
      'comptable missions quotidiennes Onisep',
    ],
  },
  'expert-comptable': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Expert-comptable une journée cabinet France',
      'expert-comptable témoignage métier France',
    ],
  },
  'agent-immobilier': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Agent immobilier une journée agence France',
      'agent immobilier accompagnement acquéreurs',
    ],
  },
  'agent-voyage': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Conseillère en voyage Onisep TV',
      'agent de voyage une journée agence France',
    ],
  },
  'vendeur-magasin': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Vendeur en micro-informatique et multimédia Onisep TV',
      'vendeur magasin une journée France',
    ],
  },
  entrepreneur: {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Entrepreneur une journée dirigeant France',
      'création entreprise témoignage entrepreneur France',
    ],
  },
  'ressources-humaines': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Chargée RH une journée entreprise France',
      'ressources humaines métier témoignage France',
    ],
  },
  logisticien: {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Logisticien entrepôt une journée France',
      'métiers logistique immersion France Travail',
    ],
  },

  // Artisanat, technique et environnement
  'mecanicien-auto': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Mécaniciens : les thérapeutes des véhicules Parcours Métiers',
      'mécanicien automobile une journée atelier France',
    ],
  },
  electricien: {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Électricien une journée chantier France',
      'électricien bâtiment immersion France Travail',
    ],
  },
  'artisan-batiment': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Les passionnés du BTP France Travail',
      'maçon plombier menuisier immersion France',
    ],
  },
  'conducteur-travaux': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Conductrice de travaux France Travail',
      'conducteur de travaux BTP une journée France',
    ],
  },
  'jardinier-paysagiste': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Jardinière paysagiste UNEP YouTube',
      'immersion CAP jardinier paysagiste Parcours Métiers',
    ],
  },
  'technicien-maintenance': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Technicien de maintenance industrielle une journée France',
      'technicien maintenance immersion France Travail',
    ],
  },
  'technicien-energies-renouvelables': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Technicien photovoltaïque une journée France',
      'conseiller info-énergie Onisep TV',
      'technicien éolien immersion France',
    ],
  },
  'ingenieur-environnement': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Ingénieure environnement une journée France',
      'ingénieur environnement missions témoignage France',
    ],
  },
  boulanger: {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Boulanger une journée 3h du matin France',
      'boulanger artisan immersion France',
    ],
  },
  cuisinier: {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Chef cuisinier immersion Florian On Air France Travail',
      'commis de cuisine 360°',
    ],
  },
  coiffeur: {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Coiffeur une journée salon France',
      'coiffeuse artisanale témoignage France',
    ],
  },

  // Sécurité, transport et droit
  'agent-securite': {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Agent de sécurité une journée France',
      'agent de sécurité SSIAP immersion France',
    ],
  },
  'conducteur-train': {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Conductrice de train SNCF Onisep TV',
      'conducteur de train une journée SNCF',
    ],
  },
  'pilote-drone': {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Pilote de drone professionnel une journée France',
      'analyste images drone Armée de Terre Onisep',
    ],
  },
  professeur: {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Professeur de mathématiques une journée collège Onisep',
      'professeur des écoles une journée France',
    ],
  },
  avocat: {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Avocat une journée cabinet France',
      'Maintenant j’aime le lundi avocat',
    ],
  },
  architecte: {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'C’est quoi le métier d’architecte Lumni',
      'architecte une journée agence France',
    ],
  },

  // Nouveaux métiers ajoutés (pour porter le référentiel à 64 métiers)
  'analyste-cybersecurite': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Analyste cybersécurité une journée France',
      'métiers cybersécurité Onisep TV',
    ],
  },
  'monteur-video': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Monteur vidéo une journée France',
      'BTS audiovisuel montage Onisep TV',
    ],
  },
  'patissier-chocolatier': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Pâtissier chocolatier une journée France',
      'CAP pâtissier immersion Parcours Métiers',
    ],
  },
  'preparateur-pharmacie': {
    sectorLabel: 'Santé et social',
    queries: [
      'Préparateur en pharmacie une journée Onisep TV',
      'préparateur pharmacie alternance France',
    ],
  },
  dieteticien: {
    sectorLabel: 'Santé et social',
    queries: [
      'Diététicien nutritionniste une journée France',
      'BTS diététique métier Onisep TV',
    ],
  },
  'moniteur-educateur': {
    sectorLabel: 'Santé et social',
    queries: [
      'Moniteur éducateur une journée France',
      'métier moniteur éducateur Parcours Métiers',
    ],
  },
  'plombier-chauffagiste': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Plombier chauffagiste une journée France Travail',
      'CAP plombier immersion Parcours Métiers',
    ],
  },
  'menuisier-ebeniste': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Menuisier ébéniste une journée atelier France',
      'CAP ébéniste menuisier Onisep TV',
    ],
  },
  'geometre-topographe': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Géomètre topographe une journée terrain France',
      'métier géomètre topographe Onisep TV',
    ],
  },
  'sapeur-pompier': {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Sapeur-pompier une journée caserne France',
      'devenir sapeur-pompier Onisep TV',
    ],
  },
  'coach-sportif': {
    sectorLabel: 'Santé et social',
    queries: [
      'Éducateur sportif BPJEPS une journée France',
      'coach sportif métier Onisep TV',
    ],
  },
  'animateur-socioculturel': {
    sectorLabel: 'Santé et social',
    queries: [
      'Animateur socioculturel une journée France',
      'BPJEPS animation métier Parcours Métiers',
    ],
  },
  psychologue: {
    sectorLabel: 'Santé et social',
    queries: [
      'Psychologue une journée hôpital cabinet France',
      'métier psychologue Onisep TV',
    ],
  },
  pharmacien: {
    sectorLabel: 'Santé et social',
    queries: [
      'Pharmacien officine une journée Onisep TV',
      'pharmacien hôpital témoignage France',
    ],
  },
  'sage-femme': {
    sectorLabel: 'Santé et social',
    queries: [
      'Sage-femme une journée maternité France',
      'métier sage-femme Onisep TV',
    ],
  },
  'data-scientist-ia': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Data scientist ingénieur IA une journée France',
      'intelligence artificielle métier Onisep TV',
    ],
  },
  'technicien-aeronautique': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Technicien maintenance aéronautique une journée France',
      'métiers aéronautique Parcours Métiers',
    ],
  },
  'agriculteur-agroecologue': {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Agriculteur agroécologie une journée France',
      'métiers agriculture durable Onisep TV',
    ],
  },
  'receptionniste-hotel': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Réceptionniste hôtel une journée France Travail',
      'hôtellerie réceptionniste Onisep TV',
    ],
  },
  estheticien: {
    sectorLabel: 'Artisanat, technique et environnement',
    queries: [
      'Esthéticienne une journée institut France',
      'socio-esthéticienne hôpital Onisep TV',
    ],
  },
  'technicien-son-lumiere': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Régisseur son et lumière spectacle une journée France',
      'technicien spectacle Onisep TV',
    ],
  },
  'traducteur-interprete': {
    sectorLabel: 'Numérique, design et communication',
    queries: [
      'Traducteur interprète une journée France',
      'métier traducteur Lumni Onisep',
    ],
  },
  'clerc-notaire': {
    sectorLabel: 'Sécurité, transport et droit',
    queries: [
      'Clerc de notaire une journée étude France',
      'collaborateur juriste notarial Onisep TV',
    ],
  },
  'conseiller-commercial-auto': {
    sectorLabel: 'Commerce, immobilier et gestion',
    queries: [
      'Conseiller commercial automobile une journée France',
      'vendeur automobile alternance Parcours Métiers',
    ],
  },
};

const CATEGORY_TO_VIDEO_SECTOR: Record<CareerCategoryId, string> = {
  A: 'Artisanat, technique et environnement',
  B: 'Artisanat, technique et environnement',
  C: 'Artisanat, technique et environnement',
  D: 'Santé et social',
  E: 'Santé et social',
  F: 'Artisanat, technique et environnement',
  G: 'Numérique, design et communication',
  H: 'Sécurité, transport et droit',
  I: 'Commerce, immobilier et gestion',
  J: 'Commerce, immobilier et gestion',
  K: 'Numérique, design et communication',
  L: 'Commerce, immobilier et gestion',
  M: 'Sécurité, transport et droit',
};

export const CAREER_VIDEO_RESOURCES: Record<string, CareerVideoResource> = CAREERS.reduce(
  (acc, career) => {
    const existing = BASE_CAREER_VIDEO_RESOURCES[career.id];
    if (existing) {
      acc[career.id] = existing;
      return acc;
    }

    const cleanName = career.name.replace(/\(.*?\)/g, '').split('/')[0].trim();
    const sectorLabel = career.categoryId
      ? CATEGORY_TO_VIDEO_SECTOR[career.categoryId]
      : 'Artisanat, technique et environnement';

    acc[career.id] = {
      sectorLabel,
      queries: [
        career.videoSearchQuery ?? `${cleanName} métier Onisep TV France`,
        `${cleanName} : immersion et journée type Parcours Métiers France`,
      ],
    };
    return acc;
  },
  {} as Record<string, CareerVideoResource>
);

export function getCareerVideoQueries(careerId: string): string[] {
  return CAREER_VIDEO_RESOURCES[careerId]?.queries ?? [];
}
