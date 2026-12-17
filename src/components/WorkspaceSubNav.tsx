import { ActiveView } from './Navbar';

interface WorkspaceSubNavProps {
  activeView: ActiveView;
  projectsCount: number;
  onNavigate: (view: ActiveView) => void;
}

const COMPASS_ITEMS: { view: ActiveView; label: string }[] = [
  { view: 'space', label: 'Mon espace' },
  { view: 'simulator', label: 'Simulateur' },
  { view: 'thirty_days', label: 'Défi 30 jours' },
  { view: 'encounters', label: 'Rencontre pro' },
  { view: 'project', label: 'Mon projet' },
  { view: 'formations', label: 'Formations' },
  { view: 'experiences', label: 'Stages & CV' },
  { view: 'skills', label: 'Défis' },
  { view: 'coach', label: 'Coach IA' },
  { view: 'videos', label: 'Vidéos' },
  { view: 'resources', label: 'Ressources' },
  { view: 'mentor', label: 'Accompagnateur' },
];

export function WorkspaceSubNav({
  activeView,
  projectsCount,
  onNavigate,
}: WorkspaceSubNavProps) {
  if (activeView === 'quiz') return null;

  return (
    <div className="print:hidden bg-white border-b border-slate-200/80">
      <nav
        aria-label="Outils du compagnon CapAvenir"
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center lg:justify-between gap-1 overflow-x-auto py-2"
      >
        {COMPASS_ITEMS.map((item) => {
          const isActive = activeView === item.view;
          const label =
            item.view === 'project' && projectsCount > 0
              ? `${item.label} (${projectsCount})`
              : item.label;

          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`min-h-[36px] px-2 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-blue-50 text-[#1D4ED8] font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
