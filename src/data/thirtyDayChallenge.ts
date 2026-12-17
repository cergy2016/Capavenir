import { ThirtyDayChallengeDay, ThirtyDayProgressEntry } from '../types/orientation';

export const THIRTY_DAY_WEEKS: {
  week: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
}[] = [
  { week: 1, title: 'Semaine 1 — Observer & décoder', subtitle: 'Sortir des idées reçues et repérer ce qui t’attire vraiment' },
  { week: 2, title: 'Semaine 2 — Tester par la pratique', subtitle: 'Expérimenter des mini-tâches et comparer les voies d’études' },
  { week: 3, title: 'Semaine 3 — Rencontrer le terrain', subtitle: 'Poser des questions à des pros, découvrir des entreprises et JPO' },
  { week: 4, title: 'Semaine 4 — Passer à l’essai & choisir librement', subtitle: 'Préparer une démarche concrète et faire le bilan de tes découvertes' },
];

export const THIRTY_DAY_CHALLENGE: ThirtyDayChallengeDay[] = [
  { day: 1, week: 1, category: 'observer', title: 'Lister 3 moments où tu as perdu la notion du temps', action: 'Note 3 activités (scolaires, sportives, bricolage, aide, création) où tu étais pleinement concentré(e) ces derniers mois.', durationMinutes: 10, deliverable: '3 situations concrètes notées' },
  { day: 2, week: 1, category: 'observer', title: 'Choisir 1 métier évident et 1 métier inattendu', action: 'Dans les fiches métiers, choisis une piste rassurante et une piste très différente de ton profil RIASEC pour comparer.', durationMinutes: 10, deliverable: '2 fiches métiers retenues' },
  { day: 3, week: 1, category: 'observer', title: 'Regarder une vidéo d’immersion réelle', action: 'Visionne une journée type sur Onisep TV, Parcours Métiers ou Maintenant j’aime le lundi et note un détail surprenant.', durationMinutes: 15, deliverable: '1 observation vidéo notée' },
  { day: 4, week: 1, category: 'observer', title: 'Repérer une contrainte que tu refuses vraiment', action: 'Identifie si les horaires décalés, le travail assis toute la journée ou la route te pèsent, puis vérifie sur tes pistes.', durationMinutes: 10, deliverable: 'Tes critères non négociables' },
  { day: 5, week: 1, category: 'observer', title: 'Lire « Une journée dans la peau de… »', action: 'Ouvre une fiche métier approfondie et compare le matin, la mi-journée et l’après-midi avec ton énergie naturelle.', durationMinutes: 10, deliverable: 'Ce qui te plaît / te freine dans la journée type' },
  { day: 6, week: 1, category: 'observer', title: 'Demander à un proche ce qu’il voit de tes forces', action: 'Demande à un parent, ami ou professeur quelle qualité il remarque le plus quand tu aides ou travailles.', durationMinutes: 10, deliverable: '1 qualité extérieure confirmée' },
  { day: 7, week: 1, category: 'observer', title: 'Faire le point de la semaine 1', action: 'Relis tes notes des jours 1 à 6 : une piste sort-elle du lot, ou veux-tu en écarter une sans regret ?', durationMinutes: 10, deliverable: 'Mini-bilan semaine 1' },

  { day: 8, week: 2, category: 'tester', title: 'Simuler « Et si je choisissais ce métier ? »', action: 'Teste ton métier n°1 dans le simulateur selon ta situation scolaire actuelle et observe les chemins possibles.', durationMinutes: 12, deliverable: 'Scénario de parcours visualisé' },
  { day: 9, week: 2, category: 'tester', title: 'Simuler une voie parallèle (alternance vs initiale)', action: 'Compare dans le simulateur le rythme en apprentissage/alternance avec le rythme scolaire classique pour le même métier.', durationMinutes: 10, deliverable: 'Préférence de rythme clarifiée' },
  { day: 10, week: 2, category: 'tester', title: 'Réaliser un premier mini-défi pratique', action: 'Ouvre le Laboratoire de compétences et commence un exercice concret de 25 à 35 min dans un domaine qui t’intrigue.', durationMinutes: 25, deliverable: 'Défi pratique commencé ou validé' },
  { day: 11, week: 2, category: 'tester', title: 'Vérifier 2 formations proches de chez toi', action: 'Consulte ONISEP ou Carif-Oref pour repérer 2 lycées, CFA, IUT ou universités accessibles depuis chez toi.', durationMinutes: 15, deliverable: '2 établissements repérés' },
  { day: 12, week: 2, category: 'tester', title: 'Comparer un parcours court et un parcours long', action: 'Regarde si un métier proche existe en CAP/BTS ou en Licence/Master et ce qui change au quotidien.', durationMinutes: 12, deliverable: 'Comparaison court vs long notée' },
  { day: 13, week: 2, category: 'tester', title: 'Identifier une passerelle de secours', action: 'Vérifie comment passer d’une voie à une autre (ex. Bac Pro → BTS, BUT → Licence pro) pour lever le stress du choix unique.', durationMinutes: 10, deliverable: '1 passerelle rassurante identifiée' },
  { day: 14, week: 2, category: 'tester', title: 'Faire le point de la semaine 2', action: 'Note ce que la pratique et la comparaison des études ont confirmé ou changé dans ton envie.', durationMinutes: 10, deliverable: 'Mini-bilan semaine 2' },

  { day: 15, week: 3, category: 'terrain', title: 'Lister 3 entreprises ou structures autour de toi', action: 'Sur La Bonne Alternance ou Google Maps, repère 3 endroits réels près de chez toi où ce métier s’exerce.', durationMinutes: 15, deliverable: '3 structures locales notées' },
  { day: 16, week: 3, category: 'terrain', title: 'Préparer 4 questions pour un professionnel', action: 'Dans l’espace Rencontre Pro, sélectionne 4 questions simples sur la réalité du métier et les débuts.', durationMinutes: 10, deliverable: 'Liste de 4 questions prête' },
  { day: 17, week: 3, category: 'terrain', title: 'Repérer une date de Journée Portes Ouvertes (JPO)', action: 'Cherche la prochaine JPO d’un lycée, CFA, IUT ou université et note la date dans ton agenda.', durationMinutes: 12, deliverable: '1 JPO ou salon repéré' },
  { day: 18, week: 3, category: 'terrain', title: 'Identifier qui dans ton réseau connaît ce secteur', action: 'Demande autour de toi (famille, voisins, profs, entraîneur) si quelqu’un connaît une personne travaillant dans ce domaine.', durationMinutes: 10, deliverable: '1 piste de contact humain' },
  { day: 19, week: 3, category: 'terrain', title: 'Envoyer 1 message poli ou passer 1 appel simple', action: 'Utilise le modèle de message court pour demander 15 minutes d’échange ou une possibilité de stage d’observation.', durationMinutes: 15, deliverable: '1 prise de contact effectuée' },
  { day: 20, week: 3, category: 'terrain', title: 'Explorer le dispositif d’immersion adapté à ton âge', action: 'Lis les modalités de stage de 3e/lycée, mini-stage CFA ou immersion PMSMP (Immersion Facile) selon ta situation.', durationMinutes: 10, deliverable: 'Dispositif d’immersion identifié' },
  { day: 21, week: 3, category: 'terrain', title: 'Faire le point de la semaine 3', action: 'Note ce que tes recherches terrain et contacts t’ont appris de concret sur le monde réel.', durationMinutes: 10, deliverable: 'Mini-bilan semaine 3' },

  { day: 22, week: 4, category: 'passer_action', title: 'Rassembler tes vraies expériences sans complexe', action: 'Note bénévolat, baby-sitting, club sportif, travaux d’école ou entraide : tout ce qui montre ton sérieux.', durationMinutes: 15, deliverable: 'Liste de tes atouts réels' },
  { day: 23, week: 4, category: 'passer_action', title: 'Générer ton CV honnête CapAvenir', action: 'Remplis l’assistant CV avec uniquement tes vraies infos et télécharge une première version propre.', durationMinutes: 20, deliverable: 'Brouillon de CV prêt' },
  { day: 24, week: 4, category: 'passer_action', title: 'Adapter une lettre ou mail de motivation sincère', action: 'Rédige 5 lignes expliquant pourquoi ce métier t’intéresse et ce que tu veux apprendre en stage/alternance.', durationMinutes: 15, deliverable: 'Texte de motivation personnalisé' },
  { day: 25, week: 4, category: 'passer_action', title: 'T’entraîner 2 minutes à te présenter à voix haute', action: 'Répète ton pitch de 30 secondes (qui je suis, ma formation visée, pourquoi ce secteur) devant un miroir ou un proche.', durationMinutes: 10, deliverable: 'Présentation orale fluide' },
  { day: 26, week: 4, category: 'passer_action', title: 'Envoyer ou déposer une candidature réelle', action: 'Passe à l’action sur 1 entreprise ou 1 vœu de formation et ajoute-le à ton tableau de suivi.', durationMinutes: 20, deliverable: '1 candidature suivie' },
  { day: 27, week: 4, category: 'passer_action', title: 'Tester une deuxième hypothèse métier', action: 'Reviens sur le simulateur avec un 2e métier (plan B motivant) pour vérifier que tu as toujours plusieurs options.', durationMinutes: 12, deliverable: 'Plan B clarifié' },
  { day: 28, week: 4, category: 'passer_action', title: 'Préparer ta fiche pour un adulte ou conseiller', action: 'Complète l’Espace accompagnateur avec 2 questions pour ton professeur principal, tes parents ou le CIO.', durationMinutes: 10, deliverable: 'Fiche rendez-vous prête' },
  { day: 29, week: 4, category: 'passer_action', title: 'Relire toutes tes découvertes du mois', action: 'Parcours tes notes des 28 derniers jours : qu’est-ce qui te rend fier(ère) parmi ce que tu as accompli ?', durationMinutes: 10, deliverable: 'Synthèse personnelle' },
  { day: 30, week: 4, category: 'passer_action', title: 'Fixer ton prochain cap sur 3 mois', action: 'Choisis 1 à 3 actions prioritaires pour les prochains mois et exporte ton bilan final + plan d’action.', durationMinutes: 15, deliverable: 'Cap des 3 prochains mois défini' },
];

export interface ThirtyDaySummary {
  completedCount: number;
  totalDays: number;
  percent: number;
  nextPendingDay: ThirtyDayChallengeDay | null;
  documentedDiscoveries: { day: number; title: string; note: string }[];
}

export function summarizeThirtyDayProgress(
  progress: Record<number, ThirtyDayProgressEntry> = {}
): ThirtyDaySummary {
  const completedDays = THIRTY_DAY_CHALLENGE.filter((d) => progress[d.day]?.completed);
  const nextPendingDay =
    THIRTY_DAY_CHALLENGE.find((d) => !progress[d.day]?.completed) ?? null;

  const documentedDiscoveries = THIRTY_DAY_CHALLENGE.map((d) => ({
    day: d.day,
    title: d.title,
    note: (progress[d.day]?.discoveryNote ?? '').trim(),
  })).filter((item) => item.note.length > 0);

  return {
    completedCount: completedDays.length,
    totalDays: THIRTY_DAY_CHALLENGE.length,
    percent: Math.round((completedDays.length / THIRTY_DAY_CHALLENGE.length) * 100),
    nextPendingDay,
    documentedDiscoveries,
  };
}
