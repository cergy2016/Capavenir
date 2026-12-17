import { Career, CvDraft, StudentIdentity } from '../types/orientation';

export const HONEST_SKILL_OPTIONS = [
  'Travail en équipe (sport, club, projets scolaires)',
  'Écoute et entraide',
  'Organisation et respect des délais',
  'Aisance avec les outils informatiques / numériques',
  'Habileté manuelle / bricolage / création concrète',
  'Curiosité et résolution de problèmes',
  'Sens du contact et accueil',
  'Prise d’initiative (projets personnels ou associatifs)',
];

function resolveAuthorName(identity?: StudentIdentity): string {
  if (!identity) return '[Prénom NOM]';
  const full = [identity.firstName.trim(), identity.lastName.trim().toUpperCase()]
    .filter(Boolean)
    .join(' ');
  return full || '[Prénom NOM]';
}

export function buildHonestCvText(
  draft: CvDraft,
  career: Career | undefined,
  identity?: StudentIdentity,
  validatedSkills: string[] = []
): string {
  const fullName = resolveAuthorName(identity);
  const careerName = career?.name ?? 'Découverte métier / Secteur ciblé';
  const situation =
    draft.ageOrSituation.trim() ||
    identity?.schoolLevel.trim() ||
    '[Ton âge / ta classe ou situation actuelle]';
  const city = draft.cityOrArea.trim() || '[Ta ville / secteur géographique]';
  const email = identity?.email.trim() || '[Ton adresse e-mail]';
  const training =
    draft.targetTraining.trim() ||
    career?.formationsFrance[0] ||
    '[Formation visée]';

  const skillsList = Array.from(
    new Set([
      ...draft.selectedSkills,
      ...validatedSkills.map((s) => `${s} (validée en atelier pratique)`),
      ...draft.customSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    ])
  );

  const skillsBlock =
    skillsList.length > 0
      ? skillsList.map((s) => `- ${s}`).join('\n')
      : '- [Sélectionne ou saisis uniquement les compétences que tu maîtrises réellement]';

  const experiencesBlock = draft.realExperiences.trim()
    ? draft.realExperiences.trim()
    : '- [Indique ici tes expériences réelles : stage d’observation, bénévolat, baby-sitting, projet scolaire, engagement associatif ou sportif — même sans emploi salarié préalable]';

  return [
    `${fullName}`,
    `${city} · ${email}`,
    ``,
    `OBJECTIF : Candidature en lien avec le métier de ${careerName}`,
    `Situation actuelle : ${situation}`,
    draft.availability.trim() ? `Disponibilités : ${draft.availability.trim()}` : '',
    ``,
    `FORMATION VISÉE / EN COURS`,
    `- ${training}`,
    ``,
    `EXPÉRIENCES RÉELLES & ENGAGEMENTS`,
    experiencesBlock,
    ``,
    `COMPÉTENCES ET ATOUTS PERSONNELS`,
    skillsBlock,
    ``,
    `MOTIVATION`,
    draft.motivationReason.trim() ||
      `Je souhaite découvrir concrètement le quotidien de ${careerName} et mettre mon sérieux et mon envie d’apprendre au service de votre équipe.`,
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}

export function buildHonestCoverLetter(
  draft: CvDraft,
  career: Career | undefined,
  identity?: StudentIdentity
): string {
  const fullName = resolveAuthorName(identity);
  const careerName = career?.name ?? 'votre secteur d’activité';
  const situation =
    draft.ageOrSituation.trim() ||
    identity?.schoolLevel.trim() ||
    'actuellement en formation';
  const training =
    draft.targetTraining.trim() ||
    career?.formationsFrance[0] ||
    'mon projet de formation';
  const skillsSnippet =
    draft.selectedSkills.length > 0
      ? draft.selectedSkills.slice(0, 3).join(', ').toLowerCase()
      : 'mon sérieux, ma curiosité et mon envie d’apprendre';

  const expSentence = draft.realExperiences.trim()
    ? `Mes expériences récentes (${draft.realExperiences.trim().split('\n')[0]}) m’ont permis de développer ${skillsSnippet}.`
    : `Au quotidien et dans mes activités personnelles ou scolaires, j’ai pu développer ${skillsSnippet}.`;

  const motivation =
    draft.motivationReason.trim() ||
    `Je m’intéresse particulièrement au métier de ${careerName} pour la réalité de ses missions sur le terrain et l’utilité de son travail.`;

  return [
    `${fullName}`,
    `${draft.cityOrArea.trim() || '[Ta ville]'}`,
    `${identity?.email.trim() || '[Ton e-mail]'}`,
    ``,
    `Objet : Candidature pour un stage / une alternance en lien avec le métier de ${careerName}`,
    ``,
    `Madame, Monsieur,`,
    ``,
    `Actuellement ${situation}, je construis mon parcours vers ${training} et je recherche une opportunité concrète (${draft.availability.trim() || 'stage d’observation, immersion ou contrat en alternance'}) au sein de votre structure.`,
    ``,
    `${motivation}`,
    ``,
    `${expSentence} Intégrer votre équipe serait pour moi une chance précieuse d’apprendre auprès de professionnels et de contribuer avec sérieux aux tâches qui me seront confiées.`,
    ``,
    `Je reste à votre disposition pour un court échange ou un entretien afin de vous présenter ma motivation de vive voix.`,
    ``,
    `Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations respectueuses.`,
    ``,
    `${fullName}`,
  ].join('\n');
}

export function buildOutreachMessage(
  draft: CvDraft,
  career: Career | undefined,
  identity?: StudentIdentity
): string {
  const fullName = resolveAuthorName(identity);
  const careerName = career?.name ?? 'votre métier';
  const situation = draft.ageOrSituation.trim() || identity?.schoolLevel.trim() || 'jeune en orientation';

  return [
    `Objet : Demande d’échange rapide ou de stage d’observation (${careerName})`,
    ``,
    `Bonjour Madame, Monsieur,`,
    ``,
    `Je m’appelle ${fullName}, je suis ${situation} et je m’intéresse de près au métier de ${careerName}.`,
    `Dans le cadre de mon orientation (et de la préparation vers ${draft.targetTraining.trim() || 'ma prochaine formation'}), auriez-vous 15 minutes pour répondre à quelques questions sur votre quotidien, ou la possibilité d’accueillir un(e) jeune pour un court stage d’observation / immersion ?`,
    ``,
    `Je peux m’adapter à vos disponibilités (${draft.availability.trim() || 'à convenir ensemble'}).`,
    `Merci beaucoup par avance pour votre temps et vos conseils !`,
    ``,
    `Cordialement,`,
    `${fullName}`,
  ].join('\n');
}

export function buildInterviewPrepTips(career?: Career): string[] {
  const name = career?.name ?? 'ce métier';
  return [
    `Expliquer en 30 secondes qui tu es aujourd’hui et pourquoi ${name} t’attire concrètement (cite 1 ou 2 missions précises).`,
    `Citer un exemple réel de situation où tu as été fiable, curieux(se) ou utile (club, école, bénévolat, stage, projet).`,
    `Montrer que tu connais les contraintes du poste (horaires, travail d’équipe, rigueur) et que tu es prêt(e) à apprendre.`,
    `Préparer 2 questions à poser à la fin : « À quoi ressemble la première semaine chez vous ? » et « Qu’attendez-vous le plus d’un(e) jeune qui débute ? ».`,
  ];
}
