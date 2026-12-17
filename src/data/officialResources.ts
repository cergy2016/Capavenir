import { OfficialResource } from '../types/orientation';

export const OFFICIAL_RESOURCES: OfficialResource[] = [
  {
    id: 'onisep',
    name: 'ONISEP',
    category: 'Orientation & Formations',
    description:
      'Le portail public officiel de référence sur les métiers, les diplômes, les établissements scolaires et les journées portes ouvertes en France.',
    usefulFor: 'Vérifier le programme d’un diplôme (CAP, Bac Pro, BTS, BUT, Licence) et localiser un établissement.',
    url: 'https://www.onisep.fr',
    verifiedSource: 'ONISEP (Éducation nationale)',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'parcoursup',
    name: 'Parcoursup',
    category: 'Admission & Diplômes',
    description:
      'La plateforme nationale officielle de préinscription en 1re année de l’enseignement supérieur en France (BTS, BUT, Licence, IFSI, écoles…).',
    usefulFor: 'Consulter les attendus de chaque formation, le calendrier officiel et formuler ses vœux.',
    url: 'https://www.parcoursup.gouv.fr',
    verifiedSource: 'Ministère de l’Enseignement supérieur',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'monmaster',
    name: 'Mon Master',
    category: 'Admission & Diplômes',
    description:
      'La plateforme nationale officielle pour candidater en 1re année de Master (Bac+4 / Bac+5) en formation initiale ou en alternance.',
    usefulFor: 'Trouver les mentions de Master après une Licence ou un BUT et connaître les modalités d’admission.',
    url: 'https://www.monmaster.gouv.fr',
    verifiedSource: 'Ministère de l’Enseignement supérieur',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'francetravail',
    name: 'France Travail',
    category: 'Stages, Alternance & Emploi',
    description:
      'Le service public de l’emploi en France : fiches métiers ROME, statistiques régionales de recrutement, offres et immersions (PMSMP).',
    usefulFor: 'Explorer la réalité du marché du travail par région et découvrir des métiers qui recrutent.',
    url: 'https://www.francetravail.fr',
    verifiedSource: 'France Travail',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: '1jeune1solution',
    name: '1jeune1solution',
    category: 'Stages, Alternance & Emploi',
    description:
      'Le portail gouvernemental dédié aux 15–25 ans pour trouver un stage, une alternance, un premier emploi, une aide financière ou un mentor.',
    usefulFor: 'Rechercher des stages/alternances, simuler ses aides (logement, permis, bourses) et accéder aux Missions Locales.',
    url: 'https://www.1jeune1solution.gouv.fr',
    verifiedSource: 'Gouvernement français',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'labonnealternance',
    name: 'La Bonne Alternance',
    category: 'Stages, Alternance & Emploi',
    description:
      'Service public permettant de trouver des contrats d’apprentissage ou de professionnalisation et d’identifier les entreprises qui recrutent souvent.',
    usefulFor: 'Repérer des entreprises pour envoyer une candidature spontanée en alternance près de chez soi.',
    url: 'https://labonnealternance.apprentissage.beta.gouv.fr',
    verifiedSource: 'Mission interministérielle pour l’apprentissage',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'servicepublic',
    name: 'Service-Public.fr',
    category: 'Vie pratique & Régions',
    description:
      'Le site officiel de l’administration française expliquant simplement les droits des apprentis, conventions de stage, bourses et démarches.',
    usefulFor: 'Vérifier les règles légales (âge minimum d’apprentissage, rémunération minimale en alternance, bourses CROUS).',
    url: 'https://www.service-public.fr/particuliers/vosdroits/N19874',
    verifiedSource: 'DILA / République française',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'francecompetences',
    name: 'France Compétences',
    category: 'Admission & Diplômes',
    description:
      'L’autorité nationale de régulation qui recense tous les diplômes et titres reconnus par l’État au répertoire national (RNCP).',
    usefulFor: 'Vérifier qu’une formation privée ou un titre professionnel est bien reconnu officiellement par l’État.',
    url: 'https://www.francecompetences.fr/recherche_certificationprofessionnelle/',
    verifiedSource: 'France Compétences',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'cidj',
    name: 'CIDJ — Info Jeunes',
    category: 'Orientation & Formations',
    description:
      'Centre d’Information et de Documentation Jeunesse proposant des guides clairs sur les métiers, les études, l’engagement et le logement.',
    usefulFor: 'Obtenir des fiches pratiques, trouver un point Info Jeunes local et préparer sa vie étudiante ou active.',
    url: 'https://www.cidj.com',
    verifiedSource: 'CIDJ / Réseau Info Jeunes',
    verifiedDate: 'Décembre 2026',
  },
  {
    id: 'portails-regionaux',
    name: 'Portails régionaux d’orientation (RCO / Carif-Oref)',
    category: 'Vie pratique & Régions',
    description:
      'Chaque région française dispose d’un portail dédié recensant les formations financées, CFA et journées portes ouvertes locales (ex. Oriane en Île-de-France, Orient’Est, C’est Qui Le Pro, Trouver mon master/formation).',
    usefulFor: 'Découvrir les formations et aides spécifiques à ta région sur le réseau officiel des Carif-Oref.',
    url: 'https://www.intercariforef.org/formations/rechercher-une-formation.html',
    verifiedSource: 'Réseau des Carif-Oref (RCO)',
    verifiedDate: 'Décembre 2026',
  },
];
