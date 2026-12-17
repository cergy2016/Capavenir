import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS } from '../data/careers';
import {
  summarizeThirtyDayProgress,
  THIRTY_DAY_CHALLENGE,
  THIRTY_DAY_WEEKS,
} from '../data/thirtyDayChallenge';
import { ThirtyDayChallengeDay, ThirtyDayProgressEntry } from '../types/orientation';
import { ActiveView } from './Navbar';

interface ThirtyDayChallengeScreenProps {
  progress: Record<number, ThirtyDayProgressEntry>;
  onUpdateDay: (day: number, next: ThirtyDayProgressEntry) => void;
  onNavigate: (view: ActiveView) => void;
}

const CATEGORY_LABELS: Record<ThirtyDayChallengeDay['category'], string> = {
  observer: 'Observer',
  tester: 'Tester',
  terrain: 'Terrain',
  passer_action: 'Passer à l’action',
};

function getQuickToolForDay(day: number): { label: string; view: ActiveView } | null {
  if (day === 2 || day === 5) return { label: `Ouvrir les ${CAREERS.length} métiers`, view: 'directory' };
  if (day === 3) return { label: 'Voir les vidéos métiers', view: 'videos' };
  if (day === 8 || day === 9 || day === 27)
    return { label: 'Ouvrir le simulateur', view: 'simulator' };
  if (day === 10) return { label: 'Ouvrir les défis pratiques', view: 'skills' };
  if (day >= 11 && day <= 13) return { label: 'Explorer les formations', view: 'formations' };
  if (day >= 15 && day <= 20) return { label: 'Ouvrir Rencontre pro', view: 'encounters' };
  if (day >= 23 && day <= 26) return { label: 'Ouvrir Stages & CV', view: 'experiences' };
  if (day === 28) return { label: 'Espace accompagnateur', view: 'mentor' };
  if (day === 30) return { label: 'Voir Mon espace', view: 'space' };
  return null;
}

export function ThirtyDayChallengeScreen({
  progress,
  onUpdateDay,
  onNavigate,
}: ThirtyDayChallengeScreenProps) {
  const [selectedWeek, setSelectedWeek] = useState<'all' | 1 | 2 | 3 | 4>('all');

  const summary = useMemo(() => summarizeThirtyDayProgress(progress), [progress]);

  const visibleDays = useMemo(() => {
    if (selectedWeek === 'all') return THIRTY_DAY_CHALLENGE;
    return THIRTY_DAY_CHALLENGE.filter((d) => d.week === selectedWeek);
  }, [selectedWeek]);

  const handleToggleDay = (day: number) => {
    const current = progress[day] ?? { completed: false, discoveryNote: '' };
    const nextCompleted = !current.completed;
    onUpdateDay(day, {
      ...current,
      completed: nextCompleted,
      completedAt: nextCompleted ? new Date().toISOString() : undefined,
    });
  };

  const handleNoteChange = (day: number, discoveryNote: string) => {
    const current = progress[day] ?? { completed: false, discoveryNote: '' };
    onUpdateDay(day, {
      ...current,
      discoveryNote,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* En-tête + image + jauge */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Le défi des 30 jours · 10 à 20 min par jour
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
              Avance par petites actions concrètes, jour après jour
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Au lieu de lire des fiches métiers sans fin, réalise chaque jour une micro-action
              simple. À la fin des 30 jours, tu repars avec des découvertes notées, des démarches
              réelles et une vision claire de ton projet.
            </p>

            {/* Progression du défi */}
            <div className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-4 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-slate-800">
                  Ta progression sur le défi
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-[#2563EB] tabular-nums whitespace-nowrap shrink-0">
                  {summary.completedCount} / {summary.totalDays} jours validés ({summary.percent} %)
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2563EB] rounded-full transition-[width] duration-300"
                  style={{ width: `${summary.percent}%` }}
                />
              </div>
              <p className="text-xs text-slate-600">
                {summary.documentedDiscoveries.length} découverte
                {summary.documentedDiscoveries.length > 1 ? 's' : ''} personnelle
                {summary.documentedDiscoveries.length > 1 ? 's' : ''} notée
                {summary.documentedDiscoveries.length > 1 ? 's' : ''} dans ton bilan.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-square max-w-[320px] mx-auto w-full rounded-2xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
              <img
                src="/assets/aistudio/image_bd0b3cda.png"
                alt="Illustration d'un jeune complétant un carnet de suivi quotidien sur 30 jours"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Prochaine action recommandée */}
      {summary.nextPendingDay ? (
        <section className="bg-blue-50/70 rounded-2xl border border-blue-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Prochaine étape proposée · Jour {summary.nextPendingDay.day}</span>
            </p>
            <h2 className="font-display text-lg font-bold text-slate-900">
              {summary.nextPendingDay.title}
            </h2>
            <p className="text-sm text-slate-700">{summary.nextPendingDay.action}</p>
          </div>
          <button
            type="button"
            onClick={() => handleToggleDay(summary.nextPendingDay!.day)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Valider le Jour {summary.nextPendingDay.day}</span>
          </button>
        </section>
      ) : (
        <section className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 sm:p-6 space-y-1">
          <p className="text-sm font-bold text-emerald-950">
            Bravo ! Tu as validé les 30 actions du défi CapAvenir.
          </p>
          <p className="text-sm text-emerald-900">
            Retrouve ci-dessous le bilan de tes découvertes et partage-le avec un accompagnateur ou
            dans ton espace personnel.
          </p>
        </section>
      )}

      {/* Filtre par semaine */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={selectedWeek === 'all'}
            onClick={() => setSelectedWeek('all')}
            className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
              selectedWeek === 'all'
                ? 'bg-[#2563EB] border-[#2563EB] text-white font-semibold'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Tout le défi (30 jours)
          </button>
          {THIRTY_DAY_WEEKS.map((w) => {
            const weekDays = THIRTY_DAY_CHALLENGE.filter((d) => d.week === w.week);
            const weekDone = weekDays.filter((d) => progress[d.day]?.completed).length;
            const active = selectedWeek === w.week;
            return (
              <button
                key={w.week}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedWeek(w.week)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#2563EB] border-[#2563EB] text-white font-semibold'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                Semaine {w.week} ({weekDone}/{weekDays.length})
              </button>
            );
          })}
        </div>

        {/* En-tête de semaine quand filtrée */}
        {selectedWeek !== 'all' && (
          <div className="bg-white rounded-xl border border-slate-200 px-4 py-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              {THIRTY_DAY_WEEKS.find((w) => w.week === selectedWeek)?.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {THIRTY_DAY_WEEKS.find((w) => w.week === selectedWeek)?.subtitle}
            </p>
          </div>
        )}

        {/* Grille des jours */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleDays.map((day) => {
            const entry = progress[day.day] ?? { completed: false, discoveryNote: '' };
            const tool = getQuickToolForDay(day.day);
            return (
              <article
                key={day.day}
                data-testid={`thirty-day-card-${day.day}`}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  entry.completed
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#2563EB]">
                      Jour {day.day} · {CATEGORY_LABELS[day.category]}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 whitespace-nowrap shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{day.durationMinutes} min</span>
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                    {day.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{day.action}</p>
                  <p className="text-xs text-slate-500">
                    <strong className="text-slate-700">Livrable attendu :</strong> {day.deliverable}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div>
                    <label
                      htmlFor={`day-note-${day.day}`}
                      className="block text-xs font-semibold text-slate-600 mb-1"
                    >
                      Ce que j’ai découvert ou réalisé :
                    </label>
                    <input
                      id={`day-note-${day.day}`}
                      type="text"
                      value={entry.discoveryNote}
                      onChange={(e) => handleNoteChange(day.day, e.target.value)}
                      placeholder="Ex : J’ai découvert que le BTS permet l’alternance dès la 1re année"
                      className="w-full min-h-[40px] px-3 py-2 text-xs sm:text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      aria-pressed={entry.completed}
                      onClick={() => handleToggleDay(day.day)}
                      className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                        entry.completed
                          ? 'bg-[#059669] border-[#059669] text-white'
                          : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {entry.completed ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Jour réalisé</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4 text-slate-400" />
                          <span>Marquer comme réalisé</span>
                        </>
                      )}
                    </button>

                    {tool && (
                      <button
                        type="button"
                        onClick={() => onNavigate(tool.view)}
                        className="min-h-[38px] inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                      >
                        <span>{tool.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bilan du défi 30 jours */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-[#2563EB]" />
            <span>Bilan de tes découvertes & réalisations</span>
          </h2>
          <span className="font-mono text-xs font-semibold text-slate-500">
            {summary.completedCount}/30 jours · {summary.documentedDiscoveries.length} notes
          </span>
        </div>

        {summary.documentedDiscoveries.length === 0 ? (
          <p className="text-sm text-slate-600">
            Complète au moins une note de découverte ci-dessus pour voir apparaître ici ton
            journal de réalisations sur 30 jours.
          </p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {summary.documentedDiscoveries.map((item) => (
              <li
                key={item.day}
                className="rounded-xl bg-[#F7F8FA] border border-slate-200 p-3.5 space-y-1"
              >
                <p className="font-mono text-xs font-semibold text-[#2563EB]">
                  Jour {item.day} · {item.title}
                </p>
                <p className="text-sm text-slate-800">{item.note}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
