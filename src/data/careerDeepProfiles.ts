import { Career, CareerDeepProfile } from '../types/orientation';

const SPECIFIC_OVERRIDES: Record<string, Partial<CareerDeepProfile>> = {
  infirmier: {
    toolsUsed: ['Matériel de soins stériles', 'Dossier patient informatisé', 'Tensiomètre, lecteur glycémie, pompes à perfusion'],
    workEnvironment: 'Hôpitaux, cliniques, EHPAD, centres de santé, établissements scolaires ou tournées en libéral.',
    qualitiesNeeded: ['Sang-froid et réactivité', 'Écoute et empathie', 'Rigueur sur les protocoles d’hygiène'],
    technicalSkills: ['Prise de constantes et bilans cliniques', 'Administration de traitements et pansements', 'Coordination avec l’équipe médicale'],
    advantages: ['Métier profondément utile et humain', 'Emploi assuré partout en France', 'Nombreuses spécialisations possibles (puériculture, bloc, anesthésie, libéral)'],
    difficulties: ['Charge émotionnelle face à la souffrance', 'Station debout prolongée et rythmes soutenus'],
    typicalDaySlots: [
      { period: 'Matin', activity: 'Transmissions avec l’équipe de nuit, tour des chambres, prises de sang et distribution des soins.' },
      { period: 'Mi-journée', activity: 'Échanges avec les médecins lors des visites, mise à jour des dossiers patients et accueil de nouveaux arrivants.' },
      { period: 'Après-midi', activity: 'Surveillance post-opératoire, explications aux familles et passation claire à l’équipe suivante.' },
    ],
  },
  'developpeur-web': {
    toolsUsed: ['Éditeur de code (VS Code)', 'Git / GitHub', 'Navigateurs et outils de test, Figma pour lire les maquettes'],
    workEnvironment: 'Bureau calme, open space en agence/entreprise tech, ou télétravail partiel ou complet.',
    qualitiesNeeded: ['Curiosité logique', 'Patience face aux bugs', 'Esprit d’équipe pour expliquer ses choix'],
    technicalSkills: ['HTML, CSS, JavaScript / TypeScript', 'Frameworks front/back et bases de données', 'Tests, accessibilité et sécurité web'],
    advantages: ['Forte demande et souplesse du télétravail', 'Création concrète visible tout de suite', 'Apprentissage continu et projets variés'],
    difficulties: ['Rester assis longtemps devant un écran', 'Devoir se mettre à jour régulièrement sur les technologies'],
    typicalDaySlots: [
      { period: 'Matin', activity: 'Point court de 15 min avec l’équipe, lecture des tickets du jour et écriture de code sur une nouvelle fonctionnalité.' },
      { period: 'Mi-journée', activity: 'Revue de code avec un collègue et tests sur téléphone et ordinateur.' },
      { period: 'Après-midi', activity: 'Correction de bugs signalés, mise en ligne sécurisée et échange avec le designer UX/UI.' },
    ],
  },
  'mecanicien-auto': {
    toolsUsed: ['Valise de diagnostic électronique', 'Pont élévateur et outillage de précision', 'Appareils de contrôle électrique (véhicules hybrides/électriques)'],
    workEnvironment: 'Atelier de garage, concession automobile ou centre technique (bruit, odeurs mécaniques, travail physique).',
    qualitiesNeeded: ['Habileté manuelle et sens du concret', 'Logique d’investigation pour trouver l’origine d’une panne', 'Soin et sens de la sécurité'],
    technicalSkills: ['Diagnostic mécanique et électronique', 'Entretien freinage, moteur, géométrie et climatisation', 'Habilitation électrique sur véhicules hybrides/électriques'],
    advantages: ['Résultat visible et immédiat quand la voiture repart', 'Secteur en pénurie de profils qualifiés', 'Possibilité d’évoluer vers chef d’atelier ou gérant de garage'],
    difficulties: ['Travail physique, postures parfois inconfortables', 'Pression des délais pour rendre les véhicules aux clients'],
    typicalDaySlots: [
      { period: 'Matin', activity: 'Accueil des véhicules déposés, passage à la valise diagnostic et repérage des pannes prioritaires.' },
      { period: 'Mi-journée', activity: 'Démontage, remplacement de pièces (freins, embrayage, capteurs) et commande des pièces manquantes.' },
      { period: 'Après-midi', activity: 'Essai routier de sécurité, nettoyage du poste de travail et explication claire des réparations au client.' },
    ],
  },
  boulanger: {
    toolsUsed: ['Pétrin mécanique', 'Fours à sole ou ventilés', 'Chambres de pousse et balances de précision'],
    workEnvironment: 'Fournil chaud et actif dès le petit matin, parfois avec contact direct avec la clientèle en boutique.',
    qualitiesNeeded: ['Régularité et endurance matinale', 'Sensibilité aux matières (farines, eau, levain)', 'Générosité et goût du travail bien fait'],
    technicalSkills: ['Maîtrise des fermentations et pétrissages', 'Façonnage manuel des pains et viennoiseries', 'Gestion des températures, cuissons et hygiène alimentaire'],
    advantages: ['Fierté de nourrir son quartier avec du fait-maison', 'Possibilité de s’installer à son compte ou voyager à l’étranger', 'Emploi immédiat après un CAP'],
    difficulties: ['Réveils très matinaux (souvent 3h–4h du matin) et travail le week-end', 'Chaleur du fournil et port de sacs de farine'],
    typicalDaySlots: [
      { period: 'Matin', activity: 'Arrivée tôt au fournil : enfournement des premières fournées, cuisson des croissants et mise en rayon.' },
      { period: 'Mi-journée', activity: 'Pétrissage des pâtes du lendemain, entretien du levain et nettoyage complet du laboratoire.' },
      { period: 'Après-midi', activity: 'Repos (journée souvent en horaires décalés ou coupée) ou préparation de commandes spéciales.' },
    ],
  },
};

export function getCareerDeepProfile(career: Career): CareerDeepProfile {
  const override = SPECIFIC_OVERRIDES[career.id];

  const defaultToolsByDigital: Record<Career['constraints']['digitalLevel'], string[]> = {
    high: [
      'Ordinateur professionnel et logiciels spécialisés du secteur',
      'Outils collaboratifs de suivi de projet et de partage',
      'Tableaux de bord numériques et documentation en ligne',
    ],
    medium: [
      'Équipements professionnels adaptés au métier',
      'Tablette ou logiciel de suivi des interventions / dossiers',
      'Outils de communication avec l’équipe et les usagers',
    ],
    low: [
      'Outils manuels ou professionnels propres au terrain',
      'Équipements de protection et de sécurité réglementaires',
      'Supports de suivi quotidien et fiches pratiques',
    ],
  };

  const defaultEnv =
    career.constraints.physicalLevel === 'terrain'
      ? `Principalement actif sur le terrain (${career.sector.toLowerCase()}) : déplacements fréquents, contact direct avec les situations réelles et gestes concrets.`
      : career.constraints.physicalLevel === 'bureau'
      ? `Majoritairement en bureau, cabinet ou studio calme (${career.sector.toLowerCase()}), avec des réunions d’équipe régulières et parfois du télétravail.`
      : `Équilibre entre temps sur le terrain (rencontres, chantiers, visites ou ateliers) et temps de préparation/suivi au bureau.`;

  const defaultConstraints = [
    career.constraints.physicalLevel === 'terrain'
      ? 'Activité physique régulière ou station debout prolongée.'
      : career.constraints.physicalLevel === 'mixte'
      ? 'Alternance entre déplacements/terrain et travail assis sur dossier.'
      : 'Travail prolongé sur écran ou en position assise.',
    career.constraints.shiftWork
      ? 'Horaires parfois décalés (tôt le matin, soirée, week-end ou astreintes selon la structure).'
      : 'Horaires généralement réguliers en semaine, avec pics ponctuels selon l’activité.',
  ].join(' ');

  const defaultQualities = [
    career.riasecCodes.includes('S') ? 'Écoute, patience et sens du contact humain' : 'Rigueur et fiabilité dans le travail quotidien',
    career.riasecCodes.includes('A') ? 'Créativité et sens de l’observation' : 'Esprit d’analyse pour résoudre les imprévus',
    career.constraints.teamMode === 'equipe'
      ? 'Esprit d’équipe et communication claire'
      : 'Autonomie et sens des responsabilités',
  ];

  const defaultTechnicalSkills = [
    ...career.missions.slice(0, 2).map((m) => m.replace(/\.$/, '')),
    `Maîtrise des méthodes et normes du secteur ${career.sector.toLowerCase()}`,
  ];

  const defaultAdvantages = [
    `Secteur porteur en France : ${career.outlook.charAt(0).toLowerCase() + career.outlook.slice(1)}`,
    career.constraints.alternanceFriendly
      ? 'Accès facilité par l’alternance ou l’apprentissage rémunéré.'
      : 'Parcours structuré et reconnu sur l’ensemble du territoire.',
    `Métiers proches accessibles par passerelles : ${career.alternatives.slice(0, 2).join(', ')}.`,
  ];

  const defaultDifficulties = [
    career.constraints.shiftWork
      ? 'Adaptation nécessaire aux horaires décalés ou aux pics d’activité.'
      : 'Exigence de régularité et de précision même lors des périodes chargées.',
    career.studyLevel === 'long'
      ? 'Parcours d’études exigeant demandant de la persévérance sur plusieurs années.'
      : 'Adaptation constante aux évolutions techniques et aux attentes du terrain.',
  ];

  const defaultSlots: CareerDeepProfile['typicalDaySlots'] = [
    {
      period: 'Matin',
      activity: `Lancement de la journée et priorité sur la mission clé : ${career.missions[0] ?? career.shortTagline}`,
    },
    {
      period: 'Mi-journée',
      activity: `Point avec les collègues ou interlocuteurs du secteur et avancée sur : ${career.missions[1] ?? 'le suivi des projets en cours.'}`,
    },
    {
      period: 'Après-midi',
      activity: `Finalisation des actions du jour, vérification qualité et préparation du lendemain (${career.missions[2] ?? 'suivi et accompagnement'}).`,
    },
  ];

  const cleanSkills = career.requiredSkills?.filter((s) => s.trim().length > 0);
  const cleanQualities = career.personalQualities?.filter((q) => q.trim().length > 0);
  const cleanAdvantages = career.advantages?.filter((a) => a.trim().length > 0);
  const cleanDifficulties = career.constraintsList?.filter((d) => d.trim().length > 0);
  const cleanEnv =
    career.workEnvironment && career.workEnvironment.length > 0
      ? career.workEnvironment.join(' · ')
      : undefined;
  const cleanSlots =
    career.typicalDaySlots && career.typicalDaySlots.length === 3
      ? career.typicalDaySlots
      : undefined;
  const cleanEvolution =
    career.employment?.careerProgression && career.employment.careerProgression.length > 0
      ? career.employment.careerProgression
      : undefined;

  const grossNote = career.grossSalary
    ? ` Brut indicatif : ${career.grossSalary.beginner} (débutant) à ${career.grossSalary.experienced} (expérimenté).`
    : '';

  return {
    typicalDayTitle: `Une journée dans la peau de : ${career.name} (exemple concret de journée type)`,
    typicalDaySlots: override?.typicalDaySlots ?? cleanSlots ?? defaultSlots,
    toolsUsed: override?.toolsUsed ?? defaultToolsByDigital[career.constraints.digitalLevel],
    workEnvironment: override?.workEnvironment ?? cleanEnv ?? defaultEnv,
    qualitiesNeeded: override?.qualitiesNeeded ?? cleanQualities ?? defaultQualities,
    technicalSkills: override?.technicalSkills ?? cleanSkills ?? defaultTechnicalSkills,
    advantages:
      override?.advantages ??
      (cleanAdvantages && cleanAdvantages.length >= 2 ? cleanAdvantages : defaultAdvantages),
    difficulties:
      override?.difficulties ??
      (cleanDifficulties && cleanDifficulties.length >= 2 ? cleanDifficulties : defaultDifficulties),
    physicalAndScheduleConstraints: override?.physicalAndScheduleConstraints ?? defaultConstraints,
    evolutionPaths:
      override?.evolutionPaths ??
      cleanEvolution ?? [
        `Spécialisation technique ou sectorielle au bout de 2 à 5 ans d’expérience.`,
        `Évolution vers la coordination d’équipe, le tutorat d’apprentis ou le conseil.`,
        `Possibilité de passerelle vers : ${career.alternatives.join(', ')}.`,
      ],
    salarySourceNote: `Fourchette indicative : ${career.salaryRange.label}.${grossNote} Repères France Travail / Onisep / DARES (données 2024–2025, variables selon région, taille de structure et expérience).`,
    employmentOutlookNote: career.outlook,
  };
}
