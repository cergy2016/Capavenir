import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CAREERS } from '../data/careers';

export type ActiveView =
  | 'welcome'
  | 'quiz'
  | 'results'
  | 'report'
  | 'directory'
  | 'videos'
  | 'project'
  | 'formations'
  | 'experiences'
  | 'skills'
  | 'coach'
  | 'space'
  | 'simulator'
  | 'thirty_days'
  | 'encounters'
  | 'resources'
  | 'mentor'
  | 'methodology';

interface NavbarProps {
  activeView: ActiveView;
  hasResults: boolean;
  favoritesCount: number;
  onNavigate: (view: ActiveView) => void;
  onStartQuiz: () => void;
}

export function Navbar({
  activeView,
  hasResults,
  favoritesCount,
  onNavigate,
  onStartQuiz,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: ActiveView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="print:hidden sticky top-0 z-30 bg-[#F7F8FA]/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-6">
        {/* Zone 1 : Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('welcome')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md px-1 cursor-pointer"
        >
          CapAvenir
        </button>

        {/* Zone 2 : 5 liens concis sur une seule ligne */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleNav('welcome')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'welcome'
                ? 'border-[#2563EB] text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Accueil
          </button>
          <button
            type="button"
            onClick={() => handleNav(hasResults ? 'results' : 'methodology')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'results' || activeView === 'report' || activeView === 'methodology'
                ? 'border-[#2563EB] text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            {hasResults
              ? `Mon bilan${favoritesCount > 0 ? ` (${favoritesCount})` : ''}`
              : 'Méthode RIASEC'}
          </button>
          <button
            type="button"
            onClick={() => handleNav('directory')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'directory'
                ? 'border-[#2563EB] text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Métiers
          </button>
          <button
            type="button"
            onClick={() => handleNav('formations')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'formations' || activeView === 'resources'
                ? 'border-[#2563EB] text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Formations
          </button>
          <button
            type="button"
            onClick={() => handleNav('coach')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              activeView === 'coach'
                ? 'border-[#2563EB] text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Coach IA
          </button>
        </nav>

        {/* Zone 3 : 1 action principale + déclencheur mobile */}
        <div className="flex items-center gap-2 shrink-0">
          {activeView !== 'quiz' && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                if (hasResults) {
                  onNavigate('space');
                } else {
                  onStartQuiz();
                }
              }}
              className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              {hasResults ? 'Mon espace' : 'Commencer mon orientation'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile complet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto">
          {[
            { view: 'welcome' as const, label: 'Accueil' },
            ...(hasResults
              ? [{ view: 'results' as const, label: `Mon bilan (${favoritesCount} favoris)` }]
              : []),
            { view: 'space' as const, label: 'Mon espace personnel' },
            { view: 'simulator' as const, label: 'Simulateur « Et si je choisissais… ? »' },
            { view: 'thirty_days' as const, label: 'Le défi des 30 jours' },
            { view: 'encounters' as const, label: 'Rencontre avec les pros & immersions' },
            { view: 'project' as const, label: 'Mon projet d’avenir & plan d’action' },
            { view: 'directory' as const, label: `Explorer les ${CAREERS.length} métiers` },
            { view: 'formations' as const, label: 'Formations (11 voies)' },
            { view: 'experiences' as const, label: 'Stages, alternance & CV' },
            { view: 'skills' as const, label: 'Laboratoire de compétences' },
            { view: 'coach' as const, label: 'Coach d’orientation IA' },
            { view: 'videos' as const, label: 'Vidéos métiers' },
            { view: 'resources' as const, label: 'Ressources officielles' },
            { view: 'mentor' as const, label: 'Espace accompagnateur' },
            { view: 'methodology' as const, label: 'Méthode RIASEC' },
          ].map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => handleNav(item.view)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeView === item.view
                  ? 'bg-blue-50 text-[#1D4ED8] font-semibold'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          {activeView !== 'quiz' && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartQuiz();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-xl"
              >
                {hasResults ? 'Refaire le test RIASEC' : 'Commencer mon orientation'}
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
