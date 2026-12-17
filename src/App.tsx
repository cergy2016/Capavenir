import { useEffect, useState } from 'react';
import { CareerSimulatorScreen } from './components/CareerSimulatorScreen';
import { CoachScreen } from './components/CoachScreen';
import { DirectoryScreen } from './components/DirectoryScreen';
import { ExperienceScreen } from './components/ExperienceScreen';
import { FinalReportScreen } from './components/FinalReportScreen';
import { FormationsExplorerScreen } from './components/FormationsExplorerScreen';
import { MentorSpaceScreen } from './components/MentorSpaceScreen';
import { MethodologyScreen } from './components/MethodologyScreen';
import { ActiveView, Navbar } from './components/Navbar';
import { PersonalSpaceScreen } from './components/PersonalSpaceScreen';
import { ProEncounterScreen } from './components/ProEncounterScreen';
import { ProjectWorkspaceScreen } from './components/ProjectWorkspaceScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { SkillsLabScreen } from './components/SkillsLabScreen';
import { ThirtyDayChallengeScreen } from './components/ThirtyDayChallengeScreen';
import { VideosScreen } from './components/VideosScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { WorkspaceSubNav } from './components/WorkspaceSubNav';
import { CAREERS_BY_ID } from './data/careers';
import { QUESTIONS } from './data/questions';
import { SKILL_CHALLENGES } from './data/skillChallenges';
import { DEFAULT_COMPANION_STATE, generatePersonalizedActionPlan } from './logic/actionPlan';
import { EMPTY_IDENTITY } from './logic/finalReport';
import { calculateRiasecScores, rankCareers } from './logic/scoring';
import {
  AnswersMap,
  CompanionState,
  FormationPathwayId,
  OrientationResult,
  StartingSituationId,
  StudentIdentity,
} from './types/orientation';

const STORAGE_KEYS = {
  answers: 'capavenir_answers_v1',
  result: 'capavenir_result_v1',
  favorites: 'capavenir_favorites_v1',
  dismissed: 'capavenir_dismissed_v1',
  identity: 'capavenir_identity_v1',
  companion: 'capavenir_companion_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'quiz';
      }
    }
    return 'welcome';
  });

  const [answers, setAnswers] = useState<AnswersMap>(() =>
    typeof window !== 'undefined' ? loadJson<AnswersMap>(STORAGE_KEYS.answers, {}) : {}
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [result, setResult] = useState<OrientationResult | null>(() =>
    typeof window !== 'undefined' ? loadJson<OrientationResult | null>(STORAGE_KEYS.result, null) : null
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadJson<string[]>(STORAGE_KEYS.favorites, []) : []
  );
  const [dismissedIds, setDismissedIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadJson<string[]>(STORAGE_KEYS.dismissed, []) : []
  );
  const [identity, setIdentity] = useState<StudentIdentity>(() =>
    typeof window !== 'undefined'
      ? loadJson<StudentIdentity>(STORAGE_KEYS.identity, EMPTY_IDENTITY)
      : EMPTY_IDENTITY
  );
  const [companion, setCompanion] = useState<CompanionState>(() => {
    if (typeof window === 'undefined') return DEFAULT_COMPANION_STATE;
    const loaded = loadJson<Partial<CompanionState>>(STORAGE_KEYS.companion, {});
    return {
      ...DEFAULT_COMPANION_STATE,
      ...loaded,
      cvDraft: { ...DEFAULT_COMPANION_STATE.cvDraft, ...(loaded.cvDraft ?? {}) },
      mentorSharing: {
        ...DEFAULT_COMPANION_STATE.mentorSharing,
        ...(loaded.mentorSharing ?? {}),
      },
      testedHypothesisCareerIds: loaded.testedHypothesisCareerIds ?? [],
      thirtyDayProgress: loaded.thirtyDayProgress ?? {},
      encounters: loaded.encounters ?? [],
      selectedProQuestions: loaded.selectedProQuestions ?? [],
    };
  });
  const [reportOpenEmail, setReportOpenEmail] = useState(false);
  const [formationsInitialTab, setFormationsInitialTab] = useState<'pathways' | 'visualizer' | 'resources'>('pathways');
  const [formationsFocusCareerId, setFormationsFocusCareerId] = useState<string | null>(null);
  const [simulatorFocusCareerId, setSimulatorFocusCareerId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.dismissed, JSON.stringify(dismissedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [dismissedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.identity, JSON.stringify(identity));
    } catch {
      // Ignore storage quota errors
    }
  }, [identity]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.companion, JSON.stringify(companion));
    } catch {
      // Ignore storage quota errors
    }
  }, [companion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearAutostartParam = () => {
    if (typeof window !== 'undefined' && window.location.search.includes('autostart')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('autostart');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  };

  const navigateTo = (view: ActiveView) => {
    clearAutostartParam();
    if (view === 'resources') {
      setFormationsInitialTab('resources');
    } else if (view === 'formations') {
      setFormationsInitialTab('pathways');
    }
    setActiveView(view);
    scrollToTop();
  };

  const handleStartFreshQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setDismissedIds([]);
    setActiveView('quiz');
    scrollToTop();
  };

  const handleResumeQuiz = () => {
    const firstUnanswered = QUESTIONS.findIndex((q) => !answers[q.id]);
    setCurrentIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    setActiveView('quiz');
    scrollToTop();
  };

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleCompleteQuiz = (finalAnswers: AnswersMap) => {
    clearAutostartParam();
    const scores = calculateRiasecScores(finalAnswers);
    const computed = rankCareers(finalAnswers, scores, 20);
    setResult(computed);
    try {
      window.localStorage.setItem(STORAGE_KEYS.result, JSON.stringify(computed));
    } catch {
      // Ignore
    }
    setActiveView('results');
    scrollToTop();
  };

  const handleSaveResult = () => {
    if (!result) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.result, JSON.stringify(result));
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteIds));
    } catch {
      // Ignore
    }
  };

  const handleToggleFavorite = (careerId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(careerId) ? prev.filter((id) => id !== careerId) : [...prev, careerId]
    );
  };

  const handleDismissCareer = (careerId: string) => {
    setDismissedIds((prev) => (prev.includes(careerId) ? prev : [...prev, careerId]));
  };

  const handleRestoreCareer = (careerId: string) => {
    setDismissedIds((prev) => prev.filter((id) => id !== careerId));
  };

  const handleAddOrSelectProjectCareer = (careerId: string) => {
    const career = CAREERS_BY_ID[careerId];
    if (!career) return;
    setCompanion((prev) => {
      const exists = prev.projectCareerIds.includes(careerId);
      const nextIds = exists ? prev.projectCareerIds : [...prev.projectCareerIds, careerId];
      const existingPlan = prev.actionPlansByCareer[careerId];
      const nextPlans =
        existingPlan && existingPlan.length > 0
          ? prev.actionPlansByCareer
          : {
              ...prev.actionPlansByCareer,
              [careerId]: generatePersonalizedActionPlan(career, answers),
            };
      return {
        ...prev,
        projectCareerIds: nextIds,
        activeProjectCareerId: careerId,
        actionPlansByCareer: nextPlans,
      };
    });
  };

  const handleToggleProjectCareer = (careerId: string) => {
    if (companion.projectCareerIds.includes(careerId)) {
      handleRemoveProjectCareer(careerId);
    } else {
      handleAddOrSelectProjectCareer(careerId);
    }
  };

  const handleRemoveProjectCareer = (careerId: string) => {
    setCompanion((prev) => {
      const nextIds = prev.projectCareerIds.filter((id) => id !== careerId);
      const nextActive =
        prev.activeProjectCareerId === careerId ? nextIds[0] ?? null : prev.activeProjectCareerId;
      return {
        ...prev,
        projectCareerIds: nextIds,
        activeProjectCareerId: nextActive,
      };
    });
  };

  const handleBuildCareerPathway = (careerId: string) => {
    handleAddOrSelectProjectCareer(careerId);
    setActiveView('project');
    scrollToTop();
  };

  const handleToggleFavoriteFormation = (id: FormationPathwayId) => {
    setCompanion((prev) => ({
      ...prev,
      favoriteFormationIds: prev.favoriteFormationIds.includes(id)
        ? prev.favoriteFormationIds.filter((f) => f !== id)
        : [...prev.favoriteFormationIds, id],
    }));
  };

  const validatedSkills = SKILL_CHALLENGES.filter(
    (c) => companion.challengeProgress[c.id]?.status === 'valide'
  ).map((c) => c.skillEarned);

  const rawSituation = answers.q1;
  const derivedSituation: StartingSituationId =
    rawSituation === 'college' ||
    rawSituation === 'lycee_gt' ||
    rawSituation === 'lycee_pro' ||
    rawSituation === 'etudiant' ||
    rawSituation === 'recherche'
      ? rawSituation
      : 'lycee_gt';

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F172A]">
      <Navbar
        activeView={activeView}
        hasResults={Boolean(result)}
        favoritesCount={favoriteIds.length}
        onNavigate={navigateTo}
        onStartQuiz={handleStartFreshQuiz}
      />

      <WorkspaceSubNav
        activeView={activeView}
        projectsCount={companion.projectCareerIds.length}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {activeView === 'welcome' && (
          <WelcomeScreen
            hasSavedResult={Boolean(result)}
            inProgressCount={answeredCount}
            onStartQuiz={handleStartFreshQuiz}
            onResumeQuiz={handleResumeQuiz}
            onViewResults={() => navigateTo('results')}
            onExploreDirectory={() => navigateTo('directory')}
            onNavigate={navigateTo}
          />
        )}

        {activeView === 'quiz' && (
          <QuizScreen
            answers={answers}
            currentIndex={currentIndex}
            onSelectAnswer={handleSelectAnswer}
            onNavigateIndex={setCurrentIndex}
            onComplete={handleCompleteQuiz}
            onExitToWelcome={() => navigateTo('welcome')}
          />
        )}

        {activeView === 'results' && result && (
          <ResultsScreen
            result={result}
            favoriteIds={favoriteIds}
            dismissedIds={dismissedIds}
            projectCareerIds={companion.projectCareerIds}
            onToggleFavorite={handleToggleFavorite}
            onDismissCareer={handleDismissCareer}
            onRestoreCareer={handleRestoreCareer}
            onToggleProjectCareer={handleToggleProjectCareer}
            onBuildCareerPathway={handleBuildCareerPathway}
            onOpenProjectWorkspace={() => navigateTo('project')}
            onSaveResult={handleSaveResult}
            onRetakeQuiz={handleStartFreshQuiz}
            onOpenFinalReport={(options) => {
              setReportOpenEmail(Boolean(options?.openEmail));
              setActiveView('report');
              scrollToTop();
              if (options?.triggerPrint) {
                window.setTimeout(() => window.print(), 180);
              }
            }}
            onOpenSimulator={(careerId) => {
              setSimulatorFocusCareerId(careerId ?? null);
              setActiveView('simulator');
              scrollToTop();
            }}
            onOpenThirtyDays={() => navigateTo('thirty_days')}
          />
        )}

        {activeView === 'report' && result && (
          <FinalReportScreen
            result={result}
            answers={answers}
            favoriteIds={favoriteIds}
            dismissedIds={dismissedIds}
            identity={identity}
            initialShowEmailPanel={reportOpenEmail}
            onChangeIdentity={setIdentity}
            onBackToResults={() => navigateTo('results')}
          />
        )}

        {activeView === 'directory' && (
          <DirectoryScreen
            favoriteIds={favoriteIds}
            projectCareerIds={companion.projectCareerIds}
            onToggleFavorite={handleToggleFavorite}
            onBuildCareerPathway={handleBuildCareerPathway}
            onStartQuiz={handleStartFreshQuiz}
          />
        )}

        {activeView === 'project' && (
          <ProjectWorkspaceScreen
            result={result}
            answers={answers}
            identity={identity}
            favoriteIds={favoriteIds}
            projectCareerIds={companion.projectCareerIds}
            activeCareerId={companion.activeProjectCareerId}
            actionPlansByCareer={companion.actionPlansByCareer}
            onSelectProjectCareer={(careerId) =>
              setCompanion((prev) => ({ ...prev, activeProjectCareerId: careerId }))
            }
            onAddProjectCareer={handleAddOrSelectProjectCareer}
            onRemoveProjectCareer={handleRemoveProjectCareer}
            onUpdateActionPlan={(careerId, items) =>
              setCompanion((prev) => ({
                ...prev,
                actionPlansByCareer: { ...prev.actionPlansByCareer, [careerId]: items },
              }))
            }
            onOpenFormationsForCareer={(careerId) => {
              setFormationsFocusCareerId(careerId);
              setFormationsInitialTab('visualizer');
              setActiveView('formations');
              scrollToTop();
            }}
            onOpenSkillsLab={() => navigateTo('skills')}
            onStartQuiz={handleStartFreshQuiz}
          />
        )}

        {(activeView === 'formations' || activeView === 'resources') && (
          <FormationsExplorerScreen
            key={`${activeView}-${formationsInitialTab}-${formationsFocusCareerId ?? ''}`}
            initialTab={activeView === 'resources' ? 'resources' : formationsInitialTab}
            selectedCareerId={formationsFocusCareerId ?? companion.activeProjectCareerId}
            favoriteFormationIds={companion.favoriteFormationIds}
            onToggleFavoriteFormation={handleToggleFavoriteFormation}
            onBuildPathwayForCareer={handleBuildCareerPathway}
          />
        )}

        {activeView === 'experiences' && (
          <ExperienceScreen
            identity={identity}
            cvDraft={companion.cvDraft}
            applications={companion.applications}
            validatedSkills={validatedSkills}
            activeProjectCareerId={companion.activeProjectCareerId}
            onUpdateCvDraft={(updated) =>
              setCompanion((prev) => ({ ...prev, cvDraft: updated }))
            }
            onAddApplication={(entry) =>
              setCompanion((prev) => ({
                ...prev,
                applications: [entry, ...prev.applications],
              }))
            }
            onUpdateApplicationStatus={(id, status) =>
              setCompanion((prev) => ({
                ...prev,
                applications: prev.applications.map((a) =>
                  a.id === id ? { ...a, status } : a
                ),
              }))
            }
            onDeleteApplication={(id) =>
              setCompanion((prev) => ({
                ...prev,
                applications: prev.applications.filter((a) => a.id !== id),
              }))
            }
          />
        )}

        {activeView === 'skills' && (
          <SkillsLabScreen
            challengeProgress={companion.challengeProgress}
            onUpdateChallengeProgress={(challengeId, next) =>
              setCompanion((prev) => ({
                ...prev,
                challengeProgress: {
                  ...prev.challengeProgress,
                  [challengeId]: next,
                },
              }))
            }
            onBuildPathwayForCareer={handleBuildCareerPathway}
          />
        )}

        {activeView === 'coach' && (
          <CoachScreen
            result={result}
            identity={identity}
            favoriteIds={favoriteIds}
            projectCareerIds={companion.projectCareerIds}
            challengeProgress={companion.challengeProgress}
            consentGranted={companion.coachConsentGranted}
            messages={companion.coachMessages}
            onToggleConsent={(granted) =>
              setCompanion((prev) => ({ ...prev, coachConsentGranted: granted }))
            }
            onUpdateMessages={(next) =>
              setCompanion((prev) => ({ ...prev, coachMessages: next }))
            }
          />
        )}

        {activeView === 'space' && (
          <PersonalSpaceScreen
            result={result}
            identity={identity}
            favoriteIds={favoriteIds}
            companion={companion}
            onNavigate={navigateTo}
            onSelectProjectCareer={handleBuildCareerPathway}
            onStartQuiz={handleStartFreshQuiz}
          />
        )}

        {activeView === 'mentor' && (
          <MentorSpaceScreen
            result={result}
            identity={identity}
            companion={companion}
            onUpdateMentorSettings={(next) =>
              setCompanion((prev) => ({ ...prev, mentorSharing: next }))
            }
          />
        )}

        {activeView === 'simulator' && (
          <CareerSimulatorScreen
            result={result}
            initialCareerId={simulatorFocusCareerId ?? companion.activeProjectCareerId}
            initialSituation={derivedSituation}
            testedHypothesisCareerIds={companion.testedHypothesisCareerIds}
            projectCareerIds={companion.projectCareerIds}
            onRecordHypothesis={(careerId) =>
              setCompanion((prev) => ({
                ...prev,
                testedHypothesisCareerIds: prev.testedHypothesisCareerIds.includes(careerId)
                  ? prev.testedHypothesisCareerIds
                  : [careerId, ...prev.testedHypothesisCareerIds],
              }))
            }
            onBuildCareerPathway={handleBuildCareerPathway}
            onOpenFormationsForCareer={(careerId) => {
              setFormationsFocusCareerId(careerId);
              setFormationsInitialTab('visualizer');
              setActiveView('formations');
              scrollToTop();
            }}
          />
        )}

        {activeView === 'thirty_days' && (
          <ThirtyDayChallengeScreen
            progress={companion.thirtyDayProgress}
            onUpdateDay={(day, next) =>
              setCompanion((prev) => ({
                ...prev,
                thirtyDayProgress: {
                  ...prev.thirtyDayProgress,
                  [day]: next,
                },
              }))
            }
            onNavigate={navigateTo}
          />
        )}

        {activeView === 'encounters' && (
          <ProEncounterScreen
            activeProjectCareerId={companion.activeProjectCareerId}
            selectedProQuestions={companion.selectedProQuestions}
            encounters={companion.encounters}
            onToggleProQuestion={(question) =>
              setCompanion((prev) => ({
                ...prev,
                selectedProQuestions: prev.selectedProQuestions.includes(question)
                  ? prev.selectedProQuestions.filter((q) => q !== question)
                  : [...prev.selectedProQuestions, question],
              }))
            }
            onAddEncounter={(entry) =>
              setCompanion((prev) => ({
                ...prev,
                encounters: [entry, ...prev.encounters],
              }))
            }
            onUpdateEncounter={(id, patch) =>
              setCompanion((prev) => ({
                ...prev,
                encounters: prev.encounters.map((e) => (e.id === id ? { ...e, ...patch } : e)),
              }))
            }
            onDeleteEncounter={(id) =>
              setCompanion((prev) => ({
                ...prev,
                encounters: prev.encounters.filter((e) => e.id !== id),
              }))
            }
          />
        )}

        {activeView === 'videos' && (
          <VideosScreen onStartQuiz={handleStartFreshQuiz} />
        )}

        {activeView === 'methodology' && (
          <MethodologyScreen onStartQuiz={handleStartFreshQuiz} />
        )}
      </main>

      <footer className="print:hidden border-t border-slate-200 bg-white py-6 px-4 sm:px-6 text-xs sm:text-sm text-slate-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p>
            CapAvenir · Compagnon d’orientation et d’insertion (14–25 ans, France) · Données
            stockées localement dans ton navigateur (RGPD).
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('directory')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Fiches métiers
            </button>
            <button
              type="button"
              onClick={() => navigateTo('formations')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Formations
            </button>
            <button
              type="button"
              onClick={() => navigateTo('resources')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Ressources officielles
            </button>
            <button
              type="button"
              onClick={() => navigateTo('mentor')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Accompagnateur
            </button>
            <button
              type="button"
              onClick={() => navigateTo('methodology')}
              className="hover:text-slate-900 cursor-pointer"
            >
              Méthode RIASEC
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
