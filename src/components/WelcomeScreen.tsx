import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck,
  Compass,
  FlaskConical,
  GitBranch,
  GraduationCap,
  MessageSquare,
  RotateCcw,
  Route,
  Users,
} from 'lucide-react';
import { CAREERS } from '../data/careers';
import { RIASEC_FAMILIES, RIASEC_ORDER } from '../data/riasecMeta';
import { ActiveView } from './Navbar';

interface WelcomeScreenProps {
  hasSavedResult: boolean;
  inProgressCount: number;
  onStartQuiz: () => void;
  onResumeQuiz: () => void;
  onViewResults: () => void;
  onExploreDirectory: () => void;
  onNavigate: (view: ActiveView) => void;
}

export function WelcomeScreen({
  hasSavedResult,
  inProgressCount,
  onStartQuiz,
  onResumeQuiz,
  onViewResults,
  onExploreDirectory,
  onNavigate,
}: WelcomeScreenProps) {
  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Hero section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-[#2563EB]">
              Compagnon d’orientation & d’avenir · 14–25 ans · France
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
              Découvre qui tu es. Explore ce qui est possible. Construis ce que tu veux devenir.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              En 5 à 8 minutes, découvre tes intérêts avec le test RIASEC, compare {CAREERS.length}{' '}
              métiers expliqués en profondeur, explore les 11 voies de formation en France et passe
              à l’action à ton rythme.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] rounded-xl transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Commencer mon orientation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {inProgressCount > 0 && inProgressCount < 36 && (
                <button
                  type="button"
                  onClick={onResumeQuiz}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 text-[#2563EB]" />
                  <span>Reprendre ({inProgressCount}/36)</span>
                </button>
              )}

              {hasSavedResult && (
                <button
                  type="button"
                  onClick={onViewResults}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>Voir mon dernier bilan</span>
                </button>
              )}

              <button
                type="button"
                onClick={onExploreDirectory}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 underline-offset-4 hover:underline cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Parcourir les {CAREERS.length} métiers</span>
              </button>
            </div>

            {/* Bandeau chiffré sobre sans pilules */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4 max-w-xl">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                  36
                </p>
                <p className="text-xs sm:text-sm text-slate-500">questions simples</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                  11 voies
                </p>
                <p className="text-xs sm:text-sm text-slate-500">formations en France</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                  {CAREERS.length}
                </p>
                <p className="text-xs sm:text-sm text-slate-500">métiers approfondis</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] flex items-center justify-center">
              <img
                src="/src/assets/images/hero_orientation_compass_1796251323709.jpg"
                alt="Illustration de jeunes découvrant différents métiers autour d'une boussole d'orientation"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* De l'idée à l'action : les outils du compagnon CapAvenir */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
            Passer progressivement de l’idée à l’action
          </h2>
          <p className="text-base text-slate-600">
            Au-delà du test d’orientation, CapAvenir réunit tous les outils concrets pour préparer
            tes études, tes stages et tes premiers choix.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              view: 'simulator' as const,
              icon: GitBranch,
              title: 'Simulateur « Et si je choisissais… ? »',
              desc: 'Teste n’importe quel métier (même hors RIASEC), compare les études, l’alternance et les passerelles.',
              cta: 'Simuler un parcours',
            },
            {
              view: 'thirty_days' as const,
              icon: CalendarCheck,
              title: 'Le défi des 30 jours',
              desc: '1 micro-action par jour pendant un mois pour découvrir, tester et noter tes avancées concrètes.',
              cta: 'Démarrer le défi',
            },
            {
              view: 'encounters' as const,
              icon: MessageSquare,
              title: 'Rencontre avec le monde pro',
              desc: 'Prépare tes questions, trouve une immersion ou JPO et garde une trace de tes échanges.',
              cta: 'Préparer une rencontre',
            },
            {
              view: 'project' as const,
              icon: Route,
              title: 'Mon projet & plan d’action',
              desc: 'Compare plusieurs métiers en 9 points et suis tes actions sur 1 semaine, 1 mois, 3 mois et 6 mois.',
              cta: 'Ouvrir Mon projet',
            },
            {
              view: 'formations' as const,
              icon: GraduationCap,
              title: '11 voies de formation',
              desc: 'CAP, Bac Pro, BTS, BUT, Licence, Master, apprentissage : visualise ton parcours pas à pas.',
              cta: 'Explorer les formations',
            },
            {
              view: 'experiences' as const,
              icon: Briefcase,
              title: 'Stages, alternance & CV',
              desc: 'Prépare un CV honnête sans rien inventer, rédige ta lettre et suis tes candidatures.',
              cta: 'Préparer mes démarches',
            },
            {
              view: 'skills' as const,
              icon: FlaskConical,
              title: 'Laboratoire de compétences',
              desc: 'Réalise 7 mini-défis pratiques de 30 minutes (code, design, santé, mécanique…) chez toi.',
              cta: 'Tester un mini-défi',
            },
            {
              view: 'coach' as const,
              icon: Bot,
              title: 'Coach d’orientation IA',
              desc: 'Pose tes questions sur Parcoursup, l’alternance ou tes doutes, avec rappel des relais humains.',
              cta: 'Discuter avec le coach',
            },
            {
              view: 'mentor' as const,
              icon: Users,
              title: 'Ressources & Accompagnateur',
              desc: '10 portails officiels français et un dossier consenti pour échanger avec tes parents ou ton CIO.',
              cta: 'Préparer un échange',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.view}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <Icon className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="font-display text-lg font-bold text-slate-900">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(card.view)}
                  className="min-h-[40px] self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Comment ça marche + 2 visuels métiers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
            Un parcours clair en trois étapes
          </h2>
          <p className="text-base text-slate-600">
            Nous croisons tes goûts personnels avec la réalité des formations et des conditions de
            travail en France, sans jamais demander d’informations sensibles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <p className="font-mono text-xs font-semibold text-[#2563EB]">01. Profil & contraintes</p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Ta situation et tes envies
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Collège, lycée, alternance ou études supérieures : tu indiques la durée d’études, le
              rythme et le cadre de travail qui te conviennent.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <p className="font-mono text-xs font-semibold text-[#2563EB]">02. Modèle RIASEC</p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              24 situations concrètes
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tu réagis à des activités de terrain, d’analyse, de création, d’entraide, de projet ou
              d’organisation pour dessiner ton profil sur 20.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <p className="font-mono text-xs font-semibold text-[#2563EB]">03. Pistes à explorer</p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              10 à 20 métiers expliqués
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Missions, diplômes en France (CAP, Bac Pro, BTS, BUT, Master…), salaires et métiers
              proches : tu gardes tes favoris et avances à ton rythme.
            </p>
          </div>
        </div>

        {/* Deux univers de parcours */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="aspect-[16/10] bg-amber-50 overflow-hidden">
              <img
                src="/src/assets/images/parcours_artisanat_terrain_1796251324560.jpg"
                alt="Illustration de métiers manuels, artisanaux et de la transition énergétique"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2">
              <p className="text-xs font-medium text-slate-500">
                CAP · Bac Pro · Apprentissage · Terrain
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Des métiers concrets et accessibles rapidement
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Boulangerie, mécanique, électricité, coiffure, paysagisme, aide-soignant ou
                artisanat du bâtiment : de nombreux secteurs recrutent dès les formations courtes et
                en alternance.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="aspect-[16/10] bg-sky-50 overflow-hidden">
              <img
                src="/src/assets/images/parcours_numerique_innovation_1796251324929.jpg"
                alt="Illustration de métiers du numérique, du pilotage de drone et de l'environnement"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2">
              <p className="text-xs font-medium text-slate-500">
                BTS · BUT · Master · Métiers émergents
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Des secteurs innovants et en pleine évolution
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Design UX/UI, développement web, données, énergies renouvelables, pilotage de drone
                ou ingénierie écologique : explore les métiers qui se transforment aujourd’hui.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Les 6 familles RIASEC expliquées simplement */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Les 6 familles d’intérêts RIASEC
          </h2>
          <p className="text-base text-slate-600">
            Chacun possède un mélange unique de ces six dimensions. Le test identifie tes trois
            familles dominantes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RIASEC_ORDER.map((fam) => {
            const meta = RIASEC_FAMILIES[fam];
            return (
              <div
                key={fam}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {meta.name} ({meta.code})
                  </h3>
                  <span className="text-xs font-medium text-slate-500">{meta.adjective}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{meta.shortDesc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
