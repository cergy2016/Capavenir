import { Career, CareerTrainingTrack, FormationPathwayId, FormationPathwayInfo } from '../types/orientation';

export const FORMATION_PATHWAYS: FormationPathwayInfo[] = [
  {
    id: 'cap',
    title: 'CAP — Certificat d’Aptitude Professionnelle',
    shortTitle: 'CAP',
    levelLabel: 'Niveau 3 (après la 3e)',
    duration: '2 ans (ou 1 an après un autre diplôme)',
    admission: 'Accessible après la classe de 3e via Affelnet ou directement en contrat d’apprentissage dès 15 ans (ou 16 ans hors cas particulier).',
    alternanceInfo: 'Très adapté à l’apprentissage en CFA (alternance semaine/entreprise ou 1 à 2 semaines).',
    establishments: 'Lycées professionnels publics ou privés sous contrat, CFA (Centres de Formation d’Apprentis), MFR, Compagnons du Devoir.',
    passerelles: [
      'Entrer en 1re professionnelle (Bac Pro) dans la même spécialité.',
      'Préparer une Mention Complémentaire (MC / Certificat de spécialisation) en 1 an.',
      'Préparer un Brevet Professionnel (BP) en 2 ans en alternance.',
    ],
    poursuites: [
      'Insertion directe dans l’emploi dès 17–18 ans.',
      'Poursuite en Bac Pro, Brevet Professionnel (BP) ou BTM.',
    ],
    description:
      'Diplôme concret centré sur l’apprentissage d’un métier manuel, artisanal ou de service grâce à beaucoup de pratique.',
    officialLinkLabel: 'Voir les CAP sur Onisep.fr',
    officialUrl: 'https://www.onisep.fr/formation/apres-la-3e/que-faire-apres-la-3e/le-cap-certificat-d-aptitude-professionnelle',
  },
  {
    id: 'bac_pro',
    title: 'Baccalauréat professionnel',
    shortTitle: 'Bac pro',
    levelLabel: 'Niveau 4 (Bac)',
    duration: '3 ans après la 3e (2 ans après un CAP)',
    admission: 'Affectation via Affelnet après la 3e (ou passerelle après un CAP / 2nde GT).',
    alternanceInfo: 'Réalisable en voie scolaire (avec 18 à 22 semaines de stage PFMP) ou en apprentissage (notamment en 1re et Terminale).',
    establishments: 'Lycées professionnels, lycées agricoles, CFA et Maisons Familiales Rurales (MFR).',
    passerelles: [
      'Accès prioritaire vers certains BTS adaptés au secteur.',
      'Mention Complémentaire ou Titre professionnel pour se spécialiser rapidement.',
    ],
    poursuites: [
      'Entrée directe dans la vie active.',
      'BTS (en lycée ou en alternance) ou parfois BUT.',
    ],
    description:
      'Diplôme professionnel permettant à la fois d’apprendre un métier sur le terrain et d’obtenir le niveau Bac.',
    officialLinkLabel: 'Comprendre le Bac Pro (Onisep)',
    officialUrl: 'https://www.onisep.fr/formation/apres-la-3e/que-faire-apres-la-3e/la-voie-professionnelle-au-lycee-ou-en-cfa/le-bac-pro',
  },
  {
    id: 'bac_gt',
    title: 'Bac général et technologique',
    shortTitle: 'Bac général / techno',
    levelLabel: 'Niveau 4 (Bac)',
    duration: '3 ans au lycée (2nde, 1re, Terminale)',
    admission: 'Passage après la classe de 3e selon les vœux et le conseil de classe.',
    alternanceInfo: 'Formation scolaire classique ; l’alternance devient ensuite possible dès le post-bac (BTS, BUT, écoles…).',
    establishments: 'Lycées généraux et technologiques (séries STI2D, STMG, ST2S, STD2A, STL, STAV…).',
    passerelles: [
      'Réorientation possible vers la voie technologique ou professionnelle en fin de 2nde.',
    ],
    poursuites: [
      'BTS, BUT, Licence universitaire, classes préparatoires, IFSI, écoles d’architecture ou d’ingénieurs via Parcoursup.',
    ],
    description:
      'Voie de culture générale ou technologique appliquée préparant la poursuite vers des études supérieures courtes ou longues.',
    officialLinkLabel: 'Explorer la voie générale et techno (Onisep)',
    officialUrl: 'https://www.onisep.fr/formation/apres-la-3e/que-faire-apres-la-3e/la-voie-generale-et-technologique',
  },
  {
    id: 'bts',
    title: 'BTS — Brevet de Technicien Supérieur',
    shortTitle: 'BTS',
    levelLabel: 'Niveau 5 (Bac +2)',
    duration: '2 ans après le Bac',
    admission: 'Sur dossier via Parcoursup (ou candidature directe en CFA pour les BTS en apprentissage). Ouvert aux bacs pro, technologiques et généraux.',
    alternanceInfo: 'Très fréquemment proposé en alternance (contrat d’apprentissage ou de professionnalisation).',
    establishments: 'Sections de technicien supérieur (STS) en lycées publics/privés et CFA.',
    passerelles: [
      'Classe préparatoire ATS en 1 an pour intégrer une école d’ingénieurs ou de commerce.',
      'Accès en Licence pro ou 3e année de Bachelor / BUT selon dossier.',
    ],
    poursuites: [
      'Insertion professionnelle rapide dès Bac+2.',
      'Licence professionnelle (Bac+3), Bachelor ou École spécialisée.',
    ],
    description:
      'Formation courte et encadrée orientée vers un secteur précis (commerce, informatique, bâtiment, tourisme, maintenance…).',
    officialLinkLabel: 'Découvrir les BTS sur Parcoursup / Onisep',
    officialUrl: 'https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-bts-brevets-de-technicien-superieur',
  },
  {
    id: 'but',
    title: 'BUT — Bachelor Universitaire de Technologie',
    shortTitle: 'BUT',
    levelLabel: 'Niveau 6 (Bac +3 / Grade Licence)',
    duration: '3 ans après le Bac',
    admission: 'Via Parcoursup après un Bac général, technologique (fort quota réservé) ou parfois professionnel.',
    alternanceInfo: 'Souvent possible dès la 2e année, parfois dès la 1re année ou en 3e année selon l’IUT.',
    establishments: 'IUT (Instituts Universitaires de Technologie) rattachés aux universités publiques.',
    passerelles: [
      'Sortie diplômante possible à Bac+2 avec le DUT intermédiaire.',
      'Passerelle vers les écoles d’ingénieurs, de commerce ou Masters.',
    ],
    poursuites: [
      'Insertion directe comme cadre intermédiaire / technicien supérieur.',
      'Poursuite en Master (via Mon Master) ou Grande École.',
    ],
    description:
      'Diplôme universitaire professionnalisant mêlant cours théoriques, projets en équipe et longs stages.',
    officialLinkLabel: 'Explorer les BUT en IUT (Onisep)',
    officialUrl: 'https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/le-but-bachelor-universitaire-de-technologie',
  },
  {
    id: 'licence',
    title: 'Licence universitaire',
    shortTitle: 'Licence',
    levelLabel: 'Niveau 6 (Bac +3)',
    duration: '3 ans (L1, L2, L3)',
    admission: 'Inscription via Parcoursup après le Bac ; demande de l’autonomie dans le travail personnel.',
    alternanceInfo: 'Généralement en formation initiale en L1/L2, parfois ouverte à l’alternance en L3.',
    establishments: 'Universités publiques partout en France (Droit, Sciences, Santé LAS, Psychologie, Économie, Arts…).',
    passerelles: [
      'Réorientation possible dès le 2e semestre ou vers une Licence professionnelle en fin de L2.',
      'Accès passerelle vers les concours paramédicaux ou sociaux.',
    ],
    poursuites: [
      'Master (Bac+5) via Mon Master.',
      'Concours de la fonction publique, enseignement ou écoles.',
    ],
    description:
      'Formation générale à l’université pour approfondir une discipline et préparer des études longues ou des concours.',
    officialLinkLabel: 'Tout savoir sur la Licence (Onisep)',
    officialUrl: 'https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-etudes-a-l-universite',
  },
  {
    id: 'licence_pro',
    title: 'Licence professionnelle',
    shortTitle: 'Licence pro',
    levelLabel: 'Niveau 6 (Bac +3)',
    duration: '1 an (après Bac+2) ou cursus en 3 ans',
    admission: 'Accessible après un BTS, un BUT 2 ou une L2 universitaire sur dossier et entretien.',
    alternanceInfo: 'Très majoritairement suivie en alternance (apprentissage ou contrat pro).',
    establishments: 'Universités et IUT en partenariat avec des entreprises ou CFA.',
    passerelles: [
      'Spécialisation directe pour un profil issu de BTS ou de L2 générale.',
    ],
    poursuites: [
      'Insertion directe sur le marché du travail comme spécialiste ou chef d’équipe.',
    ],
    description:
      'Année de spécialisation très concrète permettant d’acquérir une double compétence ou une expertise métier recherchée.',
    officialLinkLabel: 'Comprendre la Licence pro (Onisep)',
    officialUrl: 'https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/la-licence-professionnelle',
  },
  {
    id: 'master',
    title: 'Master',
    shortTitle: 'Master',
    levelLabel: 'Niveau 7 (Bac +5)',
    duration: '2 ans après Bac+3 (M1 + M2)',
    admission: 'Candidature nationale sur la plateforme Mon Master (ou admission spécifique selon école) avec un diplôme Bac+3 (Licence, BUT, Bachelor).',
    alternanceInfo: 'De nombreux Masters professionnels proposent l’alternance en M1/M2 ou uniquement en M2.',
    establishments: 'Universités publiques et instituts universitaires (IAE, INSPE, facultés de droit, sciences, lettres…).',
    passerelles: [
      'Possibilité d’intégrer un Master après une expérience professionnelle via la VAE ou reprise d’études.',
    ],
    poursuites: [
      'Insertion comme cadre, ingénieur, professeur, juriste ou expert.',
      'Doctorat (Bac+8), CRFPA (avocat) ou concours de catégorie A.',
    ],
    description:
      'Diplôme de haut niveau préparant aux métiers d’expertise, d’encadrement, d’enseignement, de recherche ou de droit.',
    officialLinkLabel: 'Consulter la plateforme Mon Master',
    officialUrl: 'https://www.monmaster.gouv.fr',
  },
  {
    id: 'ecole_specialisee',
    title: 'Écoles spécialisées (santé, social, art, architecture, ingénieur…)',
    shortTitle: 'Écoles spécialisées',
    levelLabel: 'Niveau 5 à 7 (Bac+2 à Bac+6)',
    duration: '1 à 6 ans selon le métier',
    admission: 'Via Parcoursup ou concours propres (IFSI, IFAS, IRTS, ENSA architecture, ENV vétérinaire, écoles d’art, d’ingénieurs…).',
    alternanceInfo: 'Possible dans certaines écoles (ingénieurs, commerce, numérique, travail social, soins infirmiers en 2e/3e année).',
    establishments: 'Établissements publics spécialisés (IFSI, ENSA, ENV, DN MADE) ou écoles privées (à vérifier sur France Compétences / RNCP).',
    passerelles: [
      'Beaucoup d’écoles recrutent aussi en admissions parallèles après un BTS, un BUT ou une Licence.',
    ],
    poursuites: [
      'Exercice direct d’un métier réglementé ou spécialisé.',
    ],
    description:
      'Parcours ciblés préparant directement à des métiers précis (infirmier, architecte, éducateur, designer, vétérinaire, développeur jeu vidéo…).',
    officialLinkLabel: 'Vérifier les diplômes reconnus (France Compétences)',
    officialUrl: 'https://www.francecompetences.fr/recherche_certificationprofessionnelle/',
  },
  {
    id: 'apprentissage',
    title: 'Apprentissage & Alternance',
    shortTitle: 'Apprentissage',
    levelLabel: 'Du CAP au Bac +5',
    duration: '1 à 3 ans selon le diplôme préparé',
    admission: 'Signer un contrat d’apprentissage (16–29 ans révolus, ou dès 15 ans après la 3e) avec un employeur et s’inscrire en CFA ou université.',
    alternanceInfo: 'Tu es salarié(e), rémunéré(e) chaque mois (pourcentage du SMIC selon âge et année) et tu alternes cours et entreprise.',
    establishments: 'CFA, lycées pros, IUT, universités et écoles habilitées à l’apprentissage.',
    passerelles: [
      'Tu obtiens exactement le même diplôme national qu’en voie scolaire, avec de l’expérience réelle en plus.',
    ],
    poursuites: [
      'Embauche fréquente dans l’entreprise d’accueil ou poursuite vers le diplôme supérieur toujours en alternance.',
    ],
    description:
      'Une modalité de formation qui permet d’apprendre un métier en entreprise tout en étant payé(e) et sans frais de scolarité.',
    officialLinkLabel: 'Découvrir les offres sur La Bonne Alternance',
    officialUrl: 'https://labonnealternance.apprentissage.beta.gouv.fr',
  },
  {
    id: 'reconversion',
    title: 'Formations professionnelles et reconversions',
    shortTitle: 'Formation pro / reconversion',
    levelLabel: 'Titres pros, CQP, VAE',
    duration: 'De quelques mois à 18 mois',
    admission: 'Via France Travail, Mission Locale (16–25 ans), CPF, Régions ou employeur (parfois sans condition de diplôme préalable).',
    alternanceInfo: 'Possible via contrat de professionnalisation ou POE (Préparation Opérationnelle à l’Emploi).',
    establishments: 'AFPA, GRETA, CNAM, organismes certifiés Qualiopi, centres agréés (CNAPS, DGAC drone…).',
    passerelles: [
      'Validation des Acquis de l’Expérience (VAE) pour transformer son expérience en diplôme reconnu.',
    ],
    poursuites: [
      'Accès rapide à l’emploi ou complément par un diplôme d’État.',
    ],
    description:
      'Parcours intensifs et concrets pour changer de voie, rebondir après une pause ou valider une qualification ciblée.',
    officialLinkLabel: 'S’informer sur 1jeune1solution',
    officialUrl: 'https://www.1jeune1solution.gouv.fr',
  },
];

export function getPathwayById(id: FormationPathwayId): FormationPathwayInfo | undefined {
  return FORMATION_PATHWAYS.find((p) => p.id === id);
}

/**
 * Construit 1 à 3 itinéraires réalistes (court / classique / long) pour un métier donné
 * sans jamais laisser croire qu'un seul diplôme est obligatoire lorsque plusieurs voies existent.
 */
export function buildCareerTrainingTracks(career: Career): CareerTrainingTrack[] {
  const tracks: CareerTrainingTrack[] = [];
  const f1 = career.formationsFrance[0] ?? career.studyLevelLabel;
  const f2 = career.formationsFrance[1] ?? career.formationsFrance[0] ?? career.studyLevelLabel;
  const alt = career.constraints.alternanceFriendly;

  if (career.studyLevel === 'court') {
    tracks.push({
      id: `${career.id}-court`,
      paceLabel: 'Parcours court',
      pathwayIds: alt ? ['cap', 'apprentissage'] : ['cap', 'reconversion'],
      steps: [
        { stage: 'Aujourd’hui', title: 'Collège (3e) ou reprise', detail: 'Découvrir le secteur via un stage court.' },
        { stage: 'Formation', title: f1, detail: alt ? 'Possible en CFA (apprentissage) ou lycée pro.' : 'Formation ciblée et pratique.' },
        { stage: 'Diplôme', title: career.studyLevelLabel, detail: 'Diplôme ou certification reconnue par l’État.' },
        { stage: 'Première expérience', title: alt ? 'Apprentissage / premiers remplacements' : 'Stage final ou immersion', detail: 'Prise de poste accompagnée.' },
        { stage: 'Métier', title: career.name, detail: career.salaryRange.label },
      ],
      alternancePossible: alt,
      admissionSummary: 'Après la 3e (Affelnet), en CFA dès 15-16 ans, ou en formation pro courte selon la certification.',
      establishmentsSummary: 'Lycées professionnels, CFA, MFR ou centres agréés (liste officielle sur Onisep.fr et Carif-Oref).',
      passerellesSummary: 'Possibilité ensuite de préparer un Bac Pro, un BP pour se mettre à son compte, ou un BTS.',
    });

    tracks.push({
      id: `${career.id}-classique`,
      paceLabel: 'Parcours classique',
      pathwayIds: ['bac_pro', 'bts'],
      steps: [
        { stage: 'Aujourd’hui', title: 'Lycée ou réorientation', detail: 'Consolider le socle général et technique.' },
        { stage: 'Formation', title: f2, detail: 'Bac Pro en 3 ans puis spécialisation éventuelle (BP ou BTS).' },
        { stage: 'Diplôme', title: 'Bac Pro / BTS ou Brevet Pro', detail: 'Élargit les responsabilités dès le début.' },
        { stage: 'Première expérience', title: 'Stages PFMP ou alternance', detail: 'Expérience solide valorisée par les employeurs.' },
        { stage: 'Métier', title: career.name, detail: 'Accès facilité à l’encadrement ou à l’indépendance.' },
      ],
      alternancePossible: alt,
      admissionSummary: 'Après la 3e vers un Bac Pro, ou après le Bac vers un BTS/BP via Parcoursup.',
      establishmentsSummary: 'Lycées professionnels, lycées technologiques avec STS ou CFA régionaux.',
      passerellesSummary: 'Évolution possible vers un BTS, un BUT ou la création de sa propre entreprise artisanale.',
    });
  } else if (career.studyLevel === 'intermediaire') {
    if (alt) {
      tracks.push({
        id: `${career.id}-court`,
        paceLabel: 'Parcours court',
        pathwayIds: ['apprentissage', 'bts'],
        steps: [
          { stage: 'Aujourd’hui', title: 'Terminale ou Bac obtenu', detail: 'Préparer son CV et cibler les entreprises.' },
          { stage: 'Formation', title: f1, detail: 'Voie directe Bac+2/+3 avec contrat d’alternance.' },
          { stage: 'Diplôme', title: 'BTS / Titre pro ou DE', detail: 'Diplôme professionnalisant très apprécié.' },
          { stage: 'Première expérience', title: '1 à 3 ans d’alternance', detail: 'Déjà rémunéré(e) pendant la formation.' },
          { stage: 'Métier', title: career.name, detail: career.salaryRange.label },
        ],
        alternancePossible: true,
        admissionSummary: 'Via Parcoursup ou candidature directe en CFA / école après un Bac (général, techno ou pro).',
        establishmentsSummary: 'CFA, lycées avec BTS, IUT, IFSI ou écoles du travail social selon la spécialité.',
        passerellesSummary: 'Après un Bac+2, une Licence pro ou un Bachelor permet de monter à Bac+3 en 1 an.',
      });
    }

    tracks.push({
      id: `${career.id}-classique`,
      paceLabel: 'Parcours classique',
      pathwayIds: ['bac_gt', 'but', 'ecole_specialisee'],
      steps: [
        { stage: 'Aujourd’hui', title: 'Lycée (général, techno ou pro)', detail: 'Construire son dossier sur Parcoursup.' },
        { stage: 'Formation', title: f1, detail: 'Cursus en 2 ou 3 ans mêlant théorie et stages.' },
        { stage: 'Diplôme', title: career.studyLevelLabel, detail: 'Qualification complète reconnue en France.' },
        { stage: 'Première expérience', title: 'Stages de 2e et 3e année', detail: 'Découverte de plusieurs structures.' },
        { stage: 'Métier', title: career.name, detail: career.salaryRange.label },
      ],
      alternancePossible: alt,
      admissionSummary: 'Sélection sur dossier scolaire, lettre de motivation (projet de formation motivé) et parfois entretien sur Parcoursup.',
      establishmentsSummary: 'IUT (universités publiques), lycées publics/privés ou écoles d’État (IFSI, IRTS…).',
      passerellesSummary: 'Passerelles possibles entre BTS, BUT, Licence pro et concours ou écoles.',
    });

    tracks.push({
      id: `${career.id}-long`,
      paceLabel: 'Parcours long',
      pathwayIds: ['licence', 'master'],
      steps: [
        { stage: 'Aujourd’hui', title: 'Bac ou Bac+2 validé', detail: 'Viser une spécialisation approfondie.' },
        { stage: 'Formation', title: f2, detail: 'Poursuite jusqu’à Bac+5 (Master ou École).' },
        { stage: 'Diplôme', title: 'Bac +5 / Master / Diplôme d’école', detail: 'Ouvre davantage de postes de pilotage.' },
        { stage: 'Première expérience', title: 'Stage long M2 ou alternance', detail: 'Missions proches du niveau cadre.' },
        { stage: 'Métier', title: career.name, detail: 'Accès élargi à la gestion de projet ou d’équipe.' },
      ],
      alternancePossible: alt,
      admissionSummary: 'Sur Parcoursup après le Bac, puis sur Mon Master après un Bac+3.',
      establishmentsSummary: 'Universités publiques (IAE, facultés), écoles spécialisées ou écoles d’ingénieurs.',
      passerellesSummary: 'Il est toujours possible de s’arrêter à Bac+3 puis de reprendre en Master ou VAE plus tard.',
    });
  } else {
    // studyLevel === 'long'
    tracks.push({
      id: `${career.id}-classique`,
      paceLabel: 'Parcours classique',
      pathwayIds: ['bac_gt', 'licence', 'master'],
      steps: [
        { stage: 'Aujourd’hui', title: 'Lycée (Bac général ou adapté)', detail: 'Choisir des spécialités en lien avec le domaine.' },
        { stage: 'Formation', title: f1, detail: 'Premier cycle (Licence, PASS/LAS, ENSA ou prépa).' },
        { stage: 'Diplôme', title: career.studyLevelLabel, detail: 'Validation du Master ou Diplôme d’État.' },
        { stage: 'Première expérience', title: 'Stages obligatoires ou alternance', detail: 'Mise en pratique encadrée avant l’exercice.' },
        { stage: 'Métier', title: career.name, detail: career.salaryRange.label },
      ],
      alternancePossible: alt,
      admissionSummary: 'Inscription via Parcoursup en post-bac puis sélection sur Mon Master ou concours spécifique.',
      establishmentsSummary: 'Universités, Écoles publiques spécialisées (ENSA, ENV, IFMK, INSPE) ou grandes écoles.',
      passerellesSummary: 'Beaucoup de filières longues acceptent les admissions parallèles après un BUT, un BTS ou une autre Licence.',
    });

    if (alt || career.formationsFrance.length > 1) {
      tracks.push({
        id: `${career.id}-court`,
        paceLabel: 'Parcours court',
        pathwayIds: ['but', 'licence_pro', 'reconversion'],
        steps: [
          { stage: 'Aujourd’hui', title: 'Bac ou reprise d’études', detail: 'Commencer par un socle concret dès le début.' },
          { stage: 'Formation', title: 'BTS / BUT ou Licence pro (2–3 ans)', detail: 'Acquérir vite des compétences de terrain.' },
          { stage: 'Diplôme', title: 'Bac +2 / Bac +3 intermédiaire', detail: 'Permet déjà de travailler dans le même secteur.' },
          { stage: 'Première expérience', title: 'Poste d’assistant / technicien', detail: 'Puis passerelle ou poursuite vers Bac+5.' },
          { stage: 'Métier', title: `${career.name} (via passerelle)`, detail: 'Plusieurs chemins mènent au même secteur.' },
        ],
        alternancePossible: true,
        admissionSummary: 'Permet de sécuriser un diplôme Bac+2/+3 avant de viser le Bac+5 en alternance ou en passerelle.',
        establishmentsSummary: 'IUT, lycées, CFA ou organismes de formation continue (CNAM, universités).',
        passerellesSummary: 'Après un BUT ou une Licence, accès possible aux Masters et écoles sur dossier.',
      });
    }
  }

  return tracks;
}
