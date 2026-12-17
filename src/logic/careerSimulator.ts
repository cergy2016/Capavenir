import { buildCareerTrainingTracks } from '../data/formations';
import {
  Career,
  CareerSimulationOption,
  OrientationResult,
  StartingSituationId,
} from '../types/orientation';

export const STARTING_SITUATIONS: { id: StartingSituationId; label: string; detail: string }[] = [
  { id: 'college', label: 'Au collège (4e ou 3e)', detail: 'Orientation après la 3e (Affelnet, voie pro, CFA ou lycée général)' },
  { id: 'lycee_gt', label: 'Lycée général ou technologique', detail: 'Préparation Parcoursup, BTS, BUT, Licence ou école' },
  { id: 'lycee_pro', label: 'Lycée pro, CAP ou apprentissage', detail: 'Poursuite BTS / CS / BP ou insertion rapide' },
  { id: 'etudiant', label: 'Études supérieures / Réorientation', detail: 'Passerelles semestrielles, licence pro, alternance' },
  { id: 'recherche', label: 'En recherche ou reconversion (16–25 ans)', detail: 'Formations courtes, titres pro, apprentissage, PMSMP' },
];

export interface CareerSimulationResult {
  career: Career;
  situation: StartingSituationId;
  options: CareerSimulationOption[];
  outsideRiasecNote: string;
}

function getAccessConditionForSituation(
  career: Career,
  situation: StartingSituationId,
  pace: 'court' | 'classique' | 'long'
): string {
  if (situation === 'college') {
    if (career.studyLevel === 'court' || pace === 'court') {
      return 'Après la 3e via Affelnet (lycée professionnel) ou signature d’un contrat d’apprentissage en CFA dès 15 ans.';
    }
    return 'Viser une Seconde générale/technologique (ou Bac Pro adapté), puis passer par Parcoursup après le Bac.';
  }
  if (situation === 'lycee_pro') {
    if (pace === 'court') {
      return 'Entrée directe possible avec ton CAP/Bac Pro vers l’emploi, une Mention Complémentaire (CS) ou un Brevet Professionnel.';
    }
    return 'Accessible après un Bac Pro avec un bon dossier sur Parcoursup (les BTS réservent des places prioritaires aux bacheliers pros).';
  }
  if (situation === 'etudiant') {
    return 'Admission sur dossier (Parcoursup en réorientation, passerelle universitaire ou candidature directe en CFA / Mon Master selon ton niveau actuel).';
  }
  if (situation === 'recherche') {
    return 'Accès via contrat d’apprentissage (jusqu’à 29 ans révolus), titre professionnel financé par la Région / France Travail, ou VAE après expérience.';
  }
  return 'Via Parcoursup après la Terminale (ou candidature directe pour les CFA et certaines écoles spécialisées).';
}

export function simulateCareerHypotheses(
  career: Career,
  situation: StartingSituationId,
  modePreference: 'indifferent' | 'alternance' | 'initial',
  result: OrientationResult | null
): CareerSimulationResult {
  const tracks = buildCareerTrainingTracks(career);

  const options: CareerSimulationOption[] = tracks.map((track, idx) => {
    const pace: 'court' | 'classique' | 'long' =
      track.paceLabel === 'Parcours court'
        ? 'court'
        : track.paceLabel === 'Parcours long'
        ? 'long'
        : 'classique';

    const duration =
      pace === 'court'
        ? situation === 'college'
          ? '2 à 3 ans après la 3e'
          : '1 à 2 ans (voie courte / titre pro / BTS)'
        : pace === 'long'
        ? situation === 'college'
          ? '5 ans après le Bac (+ lycée)'
          : '4 à 5 ans (Bac+5 / école)'
        : situation === 'college'
        ? '2 à 3 ans après le Bac (+ lycée)'
        : '2 à 3 ans (BTS / BUT / Licence / DE)';

    const alternanceAndPay = track.alternancePossible
      ? modePreference === 'initial'
        ? 'Formation initiale possible (avec stages obligatoires) ou bascule possible vers l’alternance selon les années.'
        : 'Alternance / apprentissage possible : formation gratuite pour toi et salaire mensuel (% du SMIC selon âge et année).'
      : 'Voie principalement en formation initiale (lycée, faculté ou institut) avec périodes de stages obligatoires.';

    return {
      id: track.id,
      label: `${track.paceLabel}${idx === 0 ? ' (piste principale)' : ''}`,
      duration,
      formations: career.formationsFrance,
      accessCondition: getAccessConditionForSituation(career, situation, pace),
      alternanceAndPay,
      alternatives: [
        ...career.alternatives.slice(0, 2).map((alt) => `Métier proche à comparer : ${alt}`),
        track.passerellesSummary,
      ],
      firstConcreteStep:
        situation === 'college'
          ? `Demander un stage d’observation de 3e/2de ou visiter un établissement qui prépare à ${career.name}.`
          : track.alternancePossible && modePreference !== 'initial'
          ? `Regarder les CFA proches de chez toi et repérer 5 entreprises locales sur La Bonne Alternance.`
          : `Consulter la fiche ONISEP de ${career.name} et noter les attendus Parcoursup / passerelles.`,
    };
  });

  if (modePreference === 'alternance') {
    options.sort((a, b) =>
      a.alternanceAndPay.includes('Alternance / apprentissage possible') ===
      b.alternanceAndPay.includes('Alternance / apprentissage possible')
        ? 0
        : a.alternanceAndPay.includes('Alternance / apprentissage possible')
        ? -1
        : 1
    );
  }

  let outsideRiasecNote =
    'Le test RIASEC éclaire tes envies actuelles, mais il ne t’enferme jamais : tu peux tester librement n’importe quel métier par curiosité.';
  if (result) {
    const topMatch = result.recommendations.find((m) => m.career.id === career.id);
    if (!topMatch || topMatch.compatibilityScore < 65) {
      outsideRiasecNote = `Hypothèse hors de tes premières recommandations RIASEC (${result.profile.code}) — et c’est une excellente démarche ! Beaucoup de jeunes se découvrent une vraie vocation en testant un métier inattendu.`;
    } else {
      outsideRiasecNote = `Ce métier apparaît déjà proche de ton profil (${topMatch.compatibilityScore} % d’affinité estimée), mais n’hésite pas à le comparer avec d’autres pistes très différentes.`;
    }
  }

  return {
    career,
    situation,
    options,
    outsideRiasecNote,
  };
}
