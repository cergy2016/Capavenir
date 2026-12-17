import {
  ArrowLeftRight,
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  GraduationCap,
  ListTodo,
  Plus,
  Printer,
  Route,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { getCareerDeepProfile } from '../data/careerDeepProfiles';
import { CAREERS, CAREERS_BY_ID } from '../data/careers';
import { generatePersonalizedActionPlan } from '../logic/actionPlan';
import { generateShareableActionPlanHtml } from '../logic/exportSummary';
import {
  ActionItem,
  ActionStatus,
  ActionTimeframe,
  AnswersMap,
  Career,
  OrientationResult,
  StudentIdentity,
} from '../types/orientation';

interface ProjectWorkspaceScreenProps {
  result: OrientationResult | null;
  answers: AnswersMap;
  identity: StudentIdentity;
  favoriteIds: string[];
  projectCareerIds: string[];
  activeCareerId: string | null;
  actionPlansByCareer: Record<string, ActionItem[]>;
  onSelectProjectCareer: (careerId: string) => void;
  onAddProjectCareer: (careerId: string) => void;
  onRemoveProjectCareer: (careerId: string) => void;
  onUpdateActionPlan: (careerId: string, items: ActionItem[]) => void;
  onOpenFormationsForCareer: (careerId: string) => void;
  onOpenSkillsLab: () => void;
  onStartQuiz: () => void;
}

const TIMEFRAMES: { id: ActionTimeframe; label: string; subtitle: string }[] = [
  { id: 'semaine', label: 'Cette semaine', subtitle: 'Premiers déclics rapides (15–30 min)' },
  { id: 'mois', label: 'Ce mois-ci', subtitle: 'Comparer les formations et tester en pratique' },
  { id: 'trois_mois', label: 'Dans les 3 prochains mois', subtitle: 'Aller à la rencontre du terrain' },
  { id: 'six_mois', label: 'Dans les 6 prochains mois', subtitle: 'Candidatures, vœux et immersion' },
];

const STATUS_LABELS: Record<ActionStatus, string> = {
  a_faire: 'À faire',
  en_cours: 'En cours',
  terminee: 'Terminée',
};

export function ProjectWorkspaceScreen({
  result,
  answers,
  identity,
  favoriteIds,
  projectCareerIds,
  activeCareerId,
  actionPlansByCareer,
  onSelectProjectCareer,
  onAddProjectCareer,
  onRemoveProjectCareer,
  onUpdateActionPlan,
  onOpenFormationsForCareer,
  onOpenSkillsLab,
  onStartQuiz,
}: ProjectWorkspaceScreenProps) {
  const [compareMode, setCompareMode] = useState(false);
  const [pickerCareerId, setPickerCareerId] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ActionStatus>('all');
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newTaskTimeframe, setNewTaskTimeframe] = useState<ActionTimeframe>('semaine');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');

  const projectCareers = useMemo(
    () =>
      projectCareerIds
        .map((id) => CAREERS_BY_ID[id])
        .filter((c): c is Career => Boolean(c)),
    [projectCareerIds]
  );

  const selectedCareer =
    (activeCareerId ? CAREERS_BY_ID[activeCareerId] : undefined) ?? projectCareers[0] ?? null;

  const suggestedCareers = useMemo(() => {
    const pool = result
      ? result.recommendations.slice(0, 12).map((m) => m.career)
      : CAREERS.slice(0, 12);
    const favPool = favoriteIds
      .map((id) => CAREERS_BY_ID[id])
      .filter((c): c is Career => Boolean(c));
    const merged = [...favPool, ...pool];
    const seen = new Set<string>();
    return merged.filter((c) => {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
  }, [result, favoriteIds]);

  const currentPlan = useMemo(() => {
    if (!selectedCareer) return [];
    return (
      actionPlansByCareer[selectedCareer.id] ??
      generatePersonalizedActionPlan(selectedCareer, answers)
    );
  }, [selectedCareer, actionPlansByCareer, answers]);

  const ensurePlanInitialized = (career: Career): ActionItem[] => {
    const existing = actionPlansByCareer[career.id];
    if (existing && existing.length > 0) return existing;
    const generated = generatePersonalizedActionPlan(career, answers);
    onUpdateActionPlan(career.id, generated);
    return generated;
  };

  const handleStatusChange = (itemId: string, status: ActionStatus) => {
    if (!selectedCareer) return;
    const base = ensurePlanInitialized(selectedCareer);
    onUpdateActionPlan(
      selectedCareer.id,
      base.map((item) => (item.id === itemId ? { ...item, status } : item))
    );
  };

  const handleNotesChange = (itemId: string, notes: string) => {
    if (!selectedCareer) return;
    const base = ensurePlanInitialized(selectedCareer);
    onUpdateActionPlan(
      selectedCareer.id,
      base.map((item) => (item.id === itemId ? { ...item, notes } : item))
    );
  };

  const handleDueDateChange = (itemId: string, dueDate: string) => {
    if (!selectedCareer) return;
    const base = ensurePlanInitialized(selectedCareer);
    onUpdateActionPlan(
      selectedCareer.id,
      base.map((item) => (item.id === itemId ? { ...item, dueDate } : item))
    );
  };

  const handleDeleteTask = (itemId: string) => {
    if (!selectedCareer) return;
    const base = ensurePlanInitialized(selectedCareer);
    onUpdateActionPlan(
      selectedCareer.id,
      base.filter((item) => item.id !== itemId)
    );
  };

  const handleAddCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCareer || !newTaskTitle.trim()) return;
    const base = ensurePlanInitialized(selectedCareer);
    const created: ActionItem = {
      id: `custom-${Date.now()}`,
      careerId: selectedCareer.id,
      timeframe: newTaskTimeframe,
      title: newTaskTitle.trim(),
      description: newTaskDesc.trim() || 'Action personnelle ajoutée à ton parcours.',
      dueDate: newTaskDueDate || undefined,
      status: 'a_faire',
      notes: '',
      isCustom: true,
    };
    onUpdateActionPlan(selectedCareer.id, [...base, created]);
    setNewTaskTitle('');
    setNewTaskDesc('');
    setNewTaskDueDate('');
    setShowAddTask(false);
  };

  const handleDownloadActionPlanHtml = () => {
    if (!selectedCareer) return;
    const html = generateShareableActionPlanHtml(
      selectedCareer.name,
      selectedCareer.sector,
      selectedCareer.studyLevelLabel,
      currentPlan,
      identity
    );
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plan-action-${selectedCareer.id}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const doneCount = currentPlan.filter((i) => i.status === 'terminee').length;
  const totalCount = currentPlan.length;
  const completionPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const selectedMatch = selectedCareer
    ? result?.recommendations.find((m) => m.career.id === selectedCareer.id)
    : undefined;
  const selectedDeep = selectedCareer ? getCareerDeepProfile(selectedCareer) : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 print:py-2">
      {/* En-tête bienveillant */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 print:border-0 print:p-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Module Projet & Plan d’action
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Maintenant, construisons ton avenir !
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sélectionne un ou plusieurs métiers pour les comparer concrètement et transformer ton
              orientation en étapes simples, réalistes et adaptées à ton rythme.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
            {projectCareers.length >= 2 && (
              <button
                type="button"
                onClick={() => setCompareMode((v) => !v)}
                aria-pressed={compareMode}
                className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                  compareMode
                    ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8]'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>{compareMode ? 'Fermer la comparaison' : `Comparer (${projectCareers.length})`}</span>
              </button>
            )}
            {!result && (
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Faire mon test RIASEC</span>
              </button>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 px-4 py-3 text-xs sm:text-sm text-slate-700">
          <strong className="text-slate-900">Ton choix reste libre :</strong> sélectionner un
          métier ici sert à explorer et tester sans engagement définitif. Tu peux ajouter, comparer
          ou changer de piste à tout moment.
        </div>
      </section>

      {/* Sélecteur de métiers pour le projet */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 print:hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Mes pistes retenues ({projectCareers.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Ajoute un métier depuis tes résultats ou choisis-en un dans la liste complète.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Ajouter un métier à mon projet"
              value={pickerCareerId}
              onChange={(e) => {
                const id = e.target.value;
                setPickerCareerId('');
                if (id) onAddProjectCareer(id);
              }}
              className="min-h-[44px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option value="">+ Ajouter un métier à explorer…</option>
              {CAREERS.filter((c) => !projectCareerIds.includes(c.id)).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.studyLevelLabel})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Suggestions rapides si peu ou pas de projets */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-500">
            {result ? 'Suggestions issues de ton profil & favoris :' : 'Pistes populaires à ajouter :'}
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedCareers.slice(0, 8).map((c) => {
              const selected = projectCareerIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() =>
                    selected ? onSelectProjectCareer(c.id) : onAddProjectCareer(c.id)
                  }
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                      : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{selected ? `✓ ${c.name}` : `+ ${c.name}`}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Onglets des projets actifs */}
        {projectCareers.length > 0 && (
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
            {projectCareers.map((career) => {
              const isCurrent = selectedCareer?.id === career.id;
              return (
                <div
                  key={career.id}
                  className={`inline-flex items-center rounded-xl border overflow-hidden ${
                    isCurrent
                      ? 'border-[#2563EB] bg-blue-50/70'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProjectCareer(career.id)}
                    className={`min-h-[42px] px-3.5 py-2 text-sm font-semibold cursor-pointer ${
                      isCurrent ? 'text-[#1D4ED8]' : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {career.name}
                  </button>
                  <button
                    type="button"
                    aria-label={`Retirer ${career.name} de mon projet`}
                    onClick={() => onRemoveProjectCareer(career.id)}
                    className="min-w-[36px] min-h-[42px] px-2 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Comparatif côte à côte (Module 1) */}
      {compareMode && projectCareers.length >= 2 && (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4 overflow-x-auto">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Comparatif de tes projets sélectionnés
          </h2>
          <table className="w-full min-w-[640px] text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Critère</th>
                {projectCareers.map((c) => (
                  <th key={c.id} className="py-2.5 px-3 font-bold text-slate-900">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-500">Durée d’études</td>
                {projectCareers.map((c) => (
                  <td key={c.id} className="py-3 px-3 font-semibold text-slate-900">
                    {c.studyLevelLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-500">Salaire indicatif</td>
                {projectCareers.map((c) => (
                  <td key={c.id} className="py-3 px-3 tabular-nums text-slate-800">
                    {c.salaryRange.label}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-500">Conditions de travail</td>
                {projectCareers.map((c) => {
                  const dp = getCareerDeepProfile(c);
                  return (
                    <td key={c.id} className="py-3 px-3 text-slate-700">
                      {dp.workEnvironment}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-500">Contrainte à anticiper</td>
                {projectCareers.map((c) => {
                  const dp = getCareerDeepProfile(c);
                  return (
                    <td key={c.id} className="py-3 px-3 text-slate-700">
                      {dp.difficulties[0]}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-500">Formation principale</td>
                {projectCareers.map((c) => (
                  <td key={c.id} className="py-3 px-3 text-slate-700">
                    {c.formationsFrance[0]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-500">Évolution possible</td>
                {projectCareers.map((c) => {
                  const dp = getCareerDeepProfile(c);
                  return (
                    <td key={c.id} className="py-3 px-3 text-slate-700">
                      {dp.evolutionPaths[0]}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </section>
      )}

      {/* État vide si aucun métier encore choisi */}
      {!selectedCareer && (
        <section className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-[#2563EB] mx-auto" />
          <h2 className="font-display text-xl font-bold text-slate-900">
            Choisis un premier métier ci-dessus pour ouvrir ta fiche projet
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Tu obtiendras automatiquement la fiche en 9 points et un plan d’action concret découpé
            sur 6 mois, modifiable à tout moment.
          </p>
        </section>
      )}

      {/* Fiche Projet en 9 points (Module 1) + Plan d'action 4 horizons (Module 6) */}
      {selectedCareer && selectedDeep && (
        <div className="space-y-8">
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">
                  Fiche projet en 9 points · {selectedCareer.sector}
                </p>
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  {selectedCareer.name}
                </h2>
                <p className="text-sm text-slate-600">{selectedCareer.shortTagline}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
                <button
                  type="button"
                  onClick={() => {
                    ensurePlanInitialized(selectedCareer);
                    document
                      .getElementById('action-plan-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer whitespace-nowrap"
                >
                  <Route className="w-4 h-4" />
                  <span>Construire mon parcours vers ce métier</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenFormationsForCareer(selectedCareer.id)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl cursor-pointer whitespace-nowrap"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Parcours de formation</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">
                  1. Pourquoi ce métier pourrait me correspondre
                </p>
                <p className="text-slate-700 leading-relaxed">
                  {selectedMatch?.whyItFits ??
                    `Ce métier mobilise les dimensions ${selectedCareer.riasecCodes.join(' / ')} et permet d’agir concrètement dans le secteur ${selectedCareer.sector.toLowerCase()}.`}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">2. Activités principales</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {selectedCareer.missions.map((m: string, i: number) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">3. Compétences nécessaires</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {selectedDeep.technicalSkills.map((sk, i) => (
                    <li key={i}>{sk}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">4. Qualités utiles</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {selectedDeep.qualitiesNeeded.map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">
                  5. Difficultés et contraintes du métier
                </p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {selectedDeep.difficulties.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">6. Conditions de travail</p>
                <p className="text-slate-700 leading-relaxed">{selectedDeep.workEnvironment}</p>
                <p className="text-xs text-slate-500">
                  {selectedDeep.physicalAndScheduleConstraints}
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">7. Évolutions possibles</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {selectedDeep.evolutionPaths.map((ev, i) => (
                    <li key={i}>{ev}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">8. Formations associées</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {selectedCareer.formationsFrance.map((f: string, i: number) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB]">9. Perspectives d’emploi</p>
                <p className="text-slate-700 leading-relaxed">{selectedCareer.outlook}</p>
                <p className="text-xs text-slate-500 tabular-nums">
                  {selectedCareer.salaryRange.label} ({selectedDeep.salarySourceNote})
                </p>
              </div>
            </div>
          </section>

          {/* Module 6 — Mon plan d'action personnalisé */}
          <section
            id="action-plan-section"
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#2563EB] flex items-center gap-1.5">
                  <ListTodo className="w-4 h-4" />
                  <span>Module 6 · Plan d’action personnalisé</span>
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  Mon plan d’action : {selectedCareer.name}
                </h2>
                <p className="text-sm text-slate-600 tabular-nums">
                  Avancement : <strong>{doneCount} / {totalCount}</strong> étapes terminées ({completionPct} %)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => setShowAddTask((v) => !v)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter une étape</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenSkillsLab}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-[#F7F8FA] hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#2563EB]" />
                  <span>Laboratoire défis</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimer / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadActionPlanHtml}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Exporter (.html)</span>
                </button>
              </div>
            </div>

            {/* Barre de progression + filtres statut */}
            <div className="space-y-4 print:hidden">
              <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] rounded-full transition-[width] duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'all', label: 'Toutes les étapes' },
                    { id: 'a_faire', label: 'À faire' },
                    { id: 'en_cours', label: 'En cours' },
                    { id: 'terminee', label: 'Terminées' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={statusFilter === f.id}
                    onClick={() => setStatusFilter(f.id)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl border cursor-pointer ${
                      statusFilter === f.id
                        ? 'bg-blue-50 border-[#2563EB] text-[#1D4ED8] font-semibold'
                        : 'bg-[#F7F8FA] border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Formulaire d'ajout d'action personnelle */}
            {showAddTask && (
              <form
                onSubmit={handleAddCustomTask}
                className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 space-y-3 print:hidden"
              >
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Ajouter une étape personnalisée
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Ex. Appeler le CFA de ma ville"
                    className="sm:col-span-2 min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
                  />
                  <select
                    aria-label="Horizon de temps"
                    value={newTaskTimeframe}
                    onChange={(e) => setNewTaskTimeframe(e.target.value as ActionTimeframe)}
                    className="min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl"
                  >
                    {TIMEFRAMES.map((tf) => (
                      <option key={tf.id} value={tf.id}>
                        {tf.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newTaskDesc}
                    onChange={(e) => setNewTaskDesc(e.target.value)}
                    placeholder="Précision ou question à poser (facultatif)"
                    className="sm:col-span-2 min-h-[42px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-xl"
                  />
                  <input
                    type="date"
                    aria-label="Date souhaitée (facultative)"
                    value={newTaskDueDate}
                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                    className="min-h-[42px] px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddTask(false)}
                    className="min-h-[40px] px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer"
                  >
                    Enregistrer l’étape
                  </button>
                </div>
              </form>
            )}

            {/* 4 horizons */}
            <div className="space-y-6">
              {TIMEFRAMES.map((tf) => {
                const items = currentPlan.filter(
                  (i) =>
                    i.timeframe === tf.id &&
                    (statusFilter === 'all' || i.status === statusFilter)
                );
                if (items.length === 0) return null;

                return (
                  <div key={tf.id} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {tf.label}
                      </h3>
                      <span className="text-xs text-slate-500">{tf.subtitle}</span>
                    </div>

                    <div className="space-y-3">
                      {items.map((item) => (
                        <article
                          key={item.id}
                          className={`rounded-xl border p-4 space-y-3 transition-colors ${
                            item.status === 'terminee'
                              ? 'bg-emerald-50/40 border-emerald-200'
                              : 'bg-[#F7F8FA] border-slate-200'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="space-y-1">
                              <h4 className="font-display text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                                {item.status === 'terminee' && (
                                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                                )}
                                <span>{item.title}</span>
                              </h4>
                              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
                              <select
                                aria-label={`Statut pour ${item.title}`}
                                value={item.status}
                                onChange={(e) =>
                                  handleStatusChange(item.id, e.target.value as ActionStatus)
                                }
                                className="min-h-[38px] px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl text-slate-800"
                              >
                                {(['a_faire', 'en_cours', 'terminee'] as ActionStatus[]).map((st) => (
                                  <option key={st} value={st}>
                                    {STATUS_LABELS[st]}
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                aria-label={`Supprimer ${item.title}`}
                                onClick={() => handleDeleteTask(item.id)}
                                className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 bg-white cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center pt-1">
                            <div className="sm:col-span-4 flex items-center gap-2">
                              <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <input
                                type="date"
                                aria-label={`Date prévue pour ${item.title}`}
                                value={item.dueDate ?? ''}
                                onChange={(e) => handleDueDateChange(item.id, e.target.value)}
                                className="w-full min-h-[36px] px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
                              />
                            </div>
                            <div className="sm:col-span-8">
                              <input
                                type="text"
                                aria-label={`Notes personnelles pour ${item.title}`}
                                value={item.notes}
                                onChange={(e) => handleNotesChange(item.id, e.target.value)}
                                placeholder="Tes notes personnelles (contact trouvé, question, date de porte ouverte…)"
                                className="w-full min-h-[36px] px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400"
                              />
                            </div>
                          </div>

                          {item.resourceUrl && (
                            <div className="pt-1">
                              <a
                                href={item.resourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                              >
                                <span>{item.resourceLabel ?? 'Ouvrir la ressource officielle'}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
