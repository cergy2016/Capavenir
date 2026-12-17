import test from 'node:test';
import assert from 'node:assert/strict';
import { CAREERS } from '../data/careers';
import { getCareerDeepProfile } from '../data/careerDeepProfiles';
import { buildCareerTrainingTracks, FORMATION_PATHWAYS } from '../data/formations';
import { OFFICIAL_RESOURCES } from '../data/officialResources';
import { SKILL_CHALLENGES } from '../data/skillChallenges';
import {
  buildCustomQuestionsForCareer,
  FIELD_DISCOVERY_FORMATS,
  PRO_QUESTION_BANK,
} from '../data/professionalEncounters';
import {
  summarizeThirtyDayProgress,
  THIRTY_DAY_CHALLENGE,
  THIRTY_DAY_WEEKS,
} from '../data/thirtyDayChallenge';
import {
  canValidateChallenge,
  computeGlobalProgressSummary,
  DEFAULT_COMPANION_STATE,
  generatePersonalizedActionPlan,
} from './actionPlan';
import { simulateCareerHypotheses, STARTING_SITUATIONS } from './careerSimulator';
import { buildHonestCoverLetter, buildHonestCvText } from './cvAssistant';

test('Module 2 : couvre les 11 voies de formation françaises et génère plusieurs parcours visuels', () => {
  assert.equal(FORMATION_PATHWAYS.length, 11);
  const expectedIds = [
    'cap',
    'bac_pro',
    'bac_gt',
    'bts',
    'but',
    'licence',
    'licence_pro',
    'master',
    'ecole_specialisee',
    'apprentissage',
    'reconversion',
  ];
  for (const id of expectedIds) {
    assert.ok(FORMATION_PATHWAYS.some((p) => p.id === id), `Voie manquante : ${id}`);
  }

  const dev = CAREERS.find((c) => c.id === 'developpeur-web')!;
  const tracks = buildCareerTrainingTracks(dev);
  assert.ok(tracks.length >= 2, 'Un métier doit proposer plusieurs itinéraires quand possible');
  for (const track of tracks) {
    assert.equal(track.steps.length, 5);
    assert.deepEqual(
      track.steps.map((s) => s.stage),
      ['Aujourd’hui', 'Formation', 'Diplôme', 'Première expérience', 'Métier']
    );
  }
});

test('Module 3 : chaque métier possède un profil approfondi avec journée type et source salariale datée', () => {
  for (const career of CAREERS) {
    const deep = getCareerDeepProfile(career);
    assert.equal(deep.typicalDaySlots.length, 3);
    assert.ok(deep.toolsUsed.length >= 2);
    assert.ok(deep.advantages.length >= 2);
    assert.ok(deep.difficulties.length >= 2);
    assert.ok(deep.salarySourceNote.includes('2024–2025'));
  }
});

test('Module 9 : les 10 ressources officielles ont des liens HTTPS vérifiés et une source datée', () => {
  assert.ok(OFFICIAL_RESOURCES.length >= 10);
  for (const res of OFFICIAL_RESOURCES) {
    assert.ok(res.url.startsWith('https://'));
    assert.ok(res.verifiedSource.length > 3);
    assert.ok(res.verifiedDate.length > 3);
  }
});

test('Module 6 : le plan d’action généré couvre les 4 horizons et s’adapte à la situation', () => {
  const dev = CAREERS.find((c) => c.id === 'developpeur-web')!;
  const planCollege = generatePersonalizedActionPlan(dev, { q1: 'college', q32: 'alternance' });
  const planRecherche = generatePersonalizedActionPlan(dev, { q1: 'recherche', q32: 'alternance' });

  for (const horizon of ['semaine', 'mois', 'trois_mois', 'six_mois'] as const) {
    assert.ok(
      planCollege.some((item) => item.timeframe === horizon),
      `Horizon manquant : ${horizon}`
    );
  }
  assert.ok(planCollege.some((i) => i.title.includes('3e')));
  assert.ok(planRecherche.some((i) => i.title.includes('Mission Locale')));
});

test('Module 5 : un mini-défi exige une autoévaluation et une réflexion réelle avant validation', () => {
  const challenge = SKILL_CHALLENGES[0];
  assert.equal(SKILL_CHALLENGES.length, 7);

  const missingCheck = canValidateChallenge(challenge, {
    status: 'en_cours',
    reflectionText: 'J ai bien compris le HTML et CSS.',
    checkedCriteria: [true, false],
  });
  assert.equal(missingCheck.valid, false);

  const missingText = canValidateChallenge(challenge, {
    status: 'en_cours',
    reflectionText: 'ok',
    checkedCriteria: [true, true],
  });
  assert.equal(missingText.valid, false);

  const valid = canValidateChallenge(challenge, {
    status: 'en_cours',
    reflectionText: 'J ai créé une page avec h1, paragraphe et CSS responsive lisible sur téléphone.',
    checkedCriteria: [true, true],
  });
  assert.equal(valid.valid, true);
});

test('Module 4 & 8 : le générateur de CV/lettre n’invente aucune expérience fictive et suit la progression', () => {
  const boulanger = CAREERS.find((c) => c.id === 'boulanger')!;
  const cv = buildHonestCvText(
    {
      ...DEFAULT_COMPANION_STATE.cvDraft,
      targetCareerId: boulanger.id,
      ageOrSituation: 'Élève de 3e (15 ans)',
      selectedSkills: ['Organisation et respect des délais'],
      realExperiences: '',
    },
    boulanger
  );
  assert.ok(cv.includes('Indique ici tes expériences réelles'));
  assert.ok(!cv.includes('5 ans d’expérience'));

  const letter = buildHonestCoverLetter(
    {
      ...DEFAULT_COMPANION_STATE.cvDraft,
      targetCareerId: boulanger.id,
      ageOrSituation: 'en classe de 3e',
    },
    boulanger
  );
  assert.ok(letter.includes('Boulanger'));

  const progress = computeGlobalProgressSummary(true, ['boulanger'], {
    ...DEFAULT_COMPANION_STATE,
    projectCareerIds: ['boulanger'],
  });
  assert.equal(progress.hasOrientationResult, true);
  assert.equal(progress.projectsCount, 1);
  assert.ok(progress.completionPercent > 0);
});

test('Simulateur métier : compare plusieurs chemins selon la situation et encourage les hypothèses hors RIASEC', () => {
  assert.equal(STARTING_SITUATIONS.length, 5);
  const electricien = CAREERS.find((c) => c.id === 'electricien')!;
  const infirmier = CAREERS.find((c) => c.id === 'infirmier')!;

  const simCollege = simulateCareerHypotheses(electricien, 'college', 'alternance', null);
  assert.ok(simCollege.options.length >= 2);
  assert.ok(simCollege.options.some((o) => o.accessCondition.includes('Affelnet')));
  assert.ok(simCollege.options[0].alternanceAndPay.includes('Alternance / apprentissage possible'));

  const simReconversion = simulateCareerHypotheses(infirmier, 'recherche', 'indifferent', {
    completedAt: '2026-01-01',
    scores: { R: 18, I: 12, A: 8, S: 4, E: 9, C: 10 },
    profile: {
      code: 'R-I-C',
      compactCode: 'RIC',
      topThree: ['R', 'I', 'C'],
      personalizedTitle: 'Profil technique',
      summary: 'Test',
      strengths: [],
      isBalanced: false,
    },
    recommendations: [],
    pathwayPicks: {} as never,
  });
  assert.ok(simReconversion.outsideRiasecNote.includes('hors de tes premières recommandations RIASEC'));
  assert.ok(simReconversion.options.some((o) => o.accessCondition.includes('apprentissage')));
});

test('Défi des 30 jours : couvre exactement 30 jours progressifs et génère un bilan des découvertes', () => {
  assert.equal(THIRTY_DAY_WEEKS.length, 4);
  assert.equal(THIRTY_DAY_CHALLENGE.length, 30);
  THIRTY_DAY_CHALLENGE.forEach((day, index) => {
    assert.equal(day.day, index + 1);
    assert.ok(day.durationMinutes >= 10);
    assert.ok(day.deliverable.length > 5);
  });

  const summary = summarizeThirtyDayProgress({
    1: { completed: true, discoveryNote: 'J aime travailler en extérieur et réparer.' },
    2: { completed: true, discoveryNote: '' },
    3: { completed: false, discoveryNote: 'Vidéo Onisep TV très claire' },
  });
  assert.equal(summary.completedCount, 2);
  assert.equal(summary.totalDays, 30);
  assert.equal(summary.percent, 7);
  assert.equal(summary.nextPendingDay?.day, 3);
  assert.equal(summary.documentedDiscoveries.length, 2);
});

test('Rencontre pro & indicateur d’actions concrètes : banque de questions, formats terrain et compteur', () => {
  assert.ok(PRO_QUESTION_BANK.length >= 4);
  assert.equal(FIELD_DISCOVERY_FORMATS.length, 3);
  for (const format of FIELD_DISCOVERY_FORMATS) {
    assert.ok(format.officialUrl.startsWith('https://'));
    assert.ok(format.checklist.length >= 3);
  }

  const dev = CAREERS.find((c) => c.id === 'developpeur-web')!;
  const custom = buildCustomQuestionsForCareer(dev);
  assert.equal(custom.length, 4);
  assert.ok(custom[0].includes(dev.name));

  const summary = computeGlobalProgressSummary(false, [], {
    ...DEFAULT_COMPANION_STATE,
    testedHypothesisCareerIds: ['infirmier', 'electricien'],
    thirtyDayProgress: {
      1: { completed: true, discoveryNote: 'Test' },
      2: { completed: true, discoveryNote: 'Test 2' },
    },
    encounters: [
      {
        id: 'enc-1',
        kind: 'entretien_pro',
        title: 'Échange avec un infirmier',
        organization: 'CHU',
        date: '2026-05-20',
        questionsPrepared: ['À quoi ressemble une journée type ?'],
        takeawayNotes: '',
        status: 'planifie',
      },
    ],
  });
  assert.equal(summary.testedHypothesesCount, 2);
  assert.equal(summary.thirtyDayDone, 2);
  assert.equal(summary.encountersDoneOrPlanned, 1);
  assert.equal(summary.concreteActionsCount, 3);
});
