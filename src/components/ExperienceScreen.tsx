import {
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Info,
  MessageSquare,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CAREERS, CAREERS_BY_ID } from '../data/careers';
import {
  buildHonestCoverLetter,
  buildHonestCvText,
  buildInterviewPrepTips,
  buildOutreachMessage,
  HONEST_SKILL_OPTIONS,
} from '../logic/cvAssistant';
import {
  ApplicationEntry,
  ApplicationStatus,
  ApplicationType,
  CvDraft,
  StudentIdentity,
} from '../types/orientation';

interface ExperienceScreenProps {
  identity: StudentIdentity;
  cvDraft: CvDraft;
  applications: ApplicationEntry[];
  validatedSkills: string[];
  activeProjectCareerId: string | null;
  onUpdateCvDraft: (updated: CvDraft) => void;
  onAddApplication: (entry: ApplicationEntry) => void;
  onUpdateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  onDeleteApplication: (id: string) => void;
}

const EXPERIENCE_LINKS = [
  {
    name: '1jeune1solution (Stages, Alternance, Premiers emplois)',
    url: 'https://www.1jeune1solution.gouv.fr',
    detail: 'Portail officiel du gouvernement pour les 15–30 ans : offres, immersions, aides.',
  },
  {
    name: 'La Bonne Alternance',
    url: 'https://labonnealternance.apprentissage.beta.gouv.fr',
    detail: 'Offres d’apprentissage et entreprises qui recrutent souvent même sans annonce.',
  },
  {
    name: 'France Travail — Immersion facile (PMSMP)',
    url: 'https://immersion-facile.beta.gouv.fr',
    detail: 'Découvrir un métier pendant quelques jours en entreprise avant de t’engager.',
  },
  {
    name: 'Service-Public.fr — Stage en entreprise',
    url: 'https://www.service-public.fr/particuliers/vosdroits/N19874',
    detail: 'Tes droits, conventions de stage et règles officielles pour les mineurs et étudiants.',
  },
];

const APP_STATUS_LABELS: Record<ApplicationStatus, string> = {
  a_contacter: 'À contacter',
  envoyee: 'Candidature envoyée',
  entretien: 'Entretien prévu',
  reponse: 'Réponse reçue',
};

export function ExperienceScreen({
  identity,
  cvDraft,
  applications,
  validatedSkills,
  activeProjectCareerId,
  onUpdateCvDraft,
  onAddApplication,
  onUpdateApplicationStatus,
  onDeleteApplication,
}: ExperienceScreenProps) {
  const [activeTab, setActiveTab] = useState<'guide' | 'cv' | 'entretien' | 'suivi'>('guide');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all');

  // Formulaire suivi candidatures
  const [company, setCompany] = useState('');
  const [sector, setSector] = useState('');
  const [appType, setAppType] = useState<ApplicationType>('stage');
  const [appDate, setAppDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [appNotes, setAppNotes] = useState('');

  const effectiveCareerId = cvDraft.targetCareerId || activeProjectCareerId || CAREERS[0].id;
  const targetCareer = CAREERS_BY_ID[effectiveCareerId];

  const effectiveDraft: CvDraft = {
    ...cvDraft,
    targetCareerId: effectiveCareerId,
  };

  const generatedCv = useMemo(
    () => buildHonestCvText(effectiveDraft, targetCareer, identity, validatedSkills),
    [effectiveDraft, targetCareer, identity, validatedSkills]
  );

  const generatedLetter = useMemo(
    () => buildHonestCoverLetter(effectiveDraft, targetCareer, identity),
    [effectiveDraft, targetCareer, identity]
  );

  const generatedOutreach = useMemo(
    () => buildOutreachMessage(effectiveDraft, targetCareer, identity),
    [effectiveDraft, targetCareer, identity]
  );

  const interviewTips = useMemo(() => buildInterviewPrepTips(targetCareer), [targetCareer]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDownloadTxt = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleSkill = (skill: string) => {
    const exists = cvDraft.selectedSkills.includes(skill);
    const next = exists
      ? cvDraft.selectedSkills.filter((s) => s !== skill)
      : [...cvDraft.selectedSkills, skill];
    onUpdateCvDraft({ ...effectiveDraft, selectedSkills: next });
  };

  const handleCreateApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim()) return;
    onAddApplication({
      id: `app-${Date.now()}`,
      company: company.trim(),
      sector: sector.trim() || targetCareer?.sector || 'Général',
      type: appType,
      status: 'a_contacter',
      date: appDate,
      notes: appNotes.trim(),
    });
    setCompany('');
    setSector('');
    setAppNotes('');
  };

  const filteredApplications = useMemo(() => {
    if (statusFilter === 'all') return applications;
    return applications.filter((a) => a.status === statusFilter);
  }, [applications, statusFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
          Module 4 · Stage, alternance et premier emploi
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
          Ma première expérience professionnelle
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Prépare tes candidatures avec des documents honnêtes qui valorisent ce que tu sais déjà
          faire, sans jamais rien inventer.
        </p>
      </header>

      {/* Onglets */}
      <div
        role="tablist"
        aria-label="Sections première expérience"
        className="flex flex-wrap gap-2 bg-white border border-slate-200 rounded-2xl p-2"
      >
        {[
          { id: 'guide' as const, label: 'Comprendre & trouver' },
          { id: 'cv' as const, label: 'Assistant CV & lettre honnête' },
          { id: 'entretien' as const, label: 'Entretien & contacter un pro' },
          { id: 'suivi' as const, label: `Suivi candidatures (${applications.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[42px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#2563EB] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ONGLET 1 : Stage vs Alternance vs Premier emploi */}
      {activeTab === 'guide' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <article className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
              <p className="text-xs font-semibold text-[#2563EB]">Découvrir le terrain</p>
              <h2 className="font-display text-lg font-bold text-slate-900">Le Stage</h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                De 5 jours (stage d’observation de 3e ou 2de) à plusieurs semaines/mois en lycée pro
                ou études supérieures. Nécessite une convention avec ton établissement (ou via
                France Travail / Mission Locale pour une immersion PMSMP).
              </p>
            </article>

            <article className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
              <p className="text-xs font-semibold text-[#059669]">Apprendre + être salarié(e)</p>
              <h2 className="font-display text-lg font-bold text-slate-900">L’Alternance</h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Tu signes un contrat de travail (apprentissage dès 15 ans après la 3e, ou
                professionnalisation) : tu alternes cours en CFA/école et pratique rémunérée en
                entreprise.
              </p>
            </article>

            <article className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
              <p className="text-xs font-semibold text-slate-600">Se lancer</p>
              <h2 className="font-display text-lg font-bold text-slate-900">Premier emploi</h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                CDD, CDI, intérim ou job saisonnier. Les employeurs regardent surtout ta fiabilité,
                ta ponctualité et ta curiosité quand tu débutes.
              </p>
            </article>
          </div>

          <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Comment trouver des entreprises près de chez toi ?
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-700 leading-relaxed">
              <li>
                Liste 10 structures autour de ta ville (PME, artisans, associations, mairies,
                commerces, cabinets, hôpitaux) même si aucune offre n’est publiée.
              </li>
              <li>
                Utilise <strong>La Bonne Alternance</strong> (entreprises repérées par l’État comme
                accueillantes) et <strong>1jeune1solution</strong>.
              </li>
              <li>
                Passe par ton entourage, tes professeurs ou ton club : beaucoup de premiers stages se
                trouvent par recommandation directe.
              </li>
              <li>
                Privilégie une candidature simple mais ciblée : montre pourquoi{' '}
                <em>cette</em> entreprise t’intéresse.
              </li>
            </ol>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {EXPERIENCE_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#F7F8FA] hover:bg-blue-50/70 border border-slate-200 hover:border-blue-200 p-4 flex items-start justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-slate-900">{link.name}</p>
                    <p className="text-xs text-slate-600">{link.detail}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ONGLET 2 : Assistant CV & Lettre honnête */}
      {activeTab === 'cv' && (
        <div className="space-y-6">
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-4 py-3 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
            <p>
              <strong>Règle d’honnêteté CapAvenir :</strong> ce générateur n’utilise que tes vraies
              informations (classe/situation, ville, compétences cochées, expériences réelles). Un
              recruteur préfère un CV sincère de débutant motivé à un CV gonflé.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Formulaire */}
            <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#2563EB]" />
                <span>Tes informations réelles</span>
              </h2>

              <div className="space-y-3 text-sm">
                <div>
                  <label htmlFor="cv-career" className="block text-xs font-semibold text-slate-700 mb-1">
                    Métier ciblé
                  </label>
                  <select
                    id="cv-career"
                    value={effectiveCareerId}
                    onChange={(e) =>
                      onUpdateCvDraft({ ...effectiveDraft, targetCareerId: e.target.value })
                    }
                    className="w-full min-h-[42px] px-3 py-2 bg-[#F7F8FA] border border-slate-200 rounded-xl"
                  >
                    {CAREERS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cv-situation" className="block text-xs font-semibold text-slate-700 mb-1">
                    Âge / situation actuelle
                  </label>
                  <input
                    id="cv-situation"
                    type="text"
                    value={effectiveDraft.ageOrSituation}
                    onChange={(e) =>
                      onUpdateCvDraft({ ...effectiveDraft, ageOrSituation: e.target.value })
                    }
                    placeholder="Ex. Élève de Terminale Pro, 17 ans"
                    className="w-full min-h-[42px] px-3 py-2 bg-[#F7F8FA] border border-slate-200 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cv-city" className="block text-xs font-semibold text-slate-700 mb-1">
                      Ville / secteur
                    </label>
                    <input
                      id="cv-city"
                      type="text"
                      value={effectiveDraft.cityOrArea}
                      onChange={(e) =>
                        onUpdateCvDraft({ ...effectiveDraft, cityOrArea: e.target.value })
                      }
                      placeholder="Ex. Nantes / Loire-Atlantique"
                      className="w-full min-h-[42px] px-3 py-2 bg-[#F7F8FA] border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div>
                    <label htmlFor="cv-avail" className="block text-xs font-semibold text-slate-700 mb-1">
                      Disponibilités
                    </label>
                    <input
                      id="cv-avail"
                      type="text"
                      value={effectiveDraft.availability}
                      onChange={(e) =>
                        onUpdateCvDraft({ ...effectiveDraft, availability: e.target.value })
                      }
                      placeholder="Ex. Juin 2026 ou rentrée sept."
                      className="w-full min-h-[42px] px-3 py-2 bg-[#F7F8FA] border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cv-training" className="block text-xs font-semibold text-slate-700 mb-1">
                    Formation visée ou en cours
                  </label>
                  <input
                    id="cv-training"
                    type="text"
                    value={effectiveDraft.targetTraining}
                    onChange={(e) =>
                      onUpdateCvDraft({ ...effectiveDraft, targetTraining: e.target.value })
                    }
                    placeholder={targetCareer?.formationsFrance[0] ?? 'Ex. BTS SIO en alternance'}
                    className="w-full min-h-[42px] px-3 py-2 bg-[#F7F8FA] border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-700 mb-1.5">
                    Compétences que tu possèdes vraiment
                  </p>
                  <div className="space-y-1.5">
                    {HONEST_SKILL_OPTIONS.map((skill) => {
                      const checked = effectiveDraft.selectedSkills.includes(skill);
                      return (
                        <label
                          key={skill}
                          className="flex items-start gap-2 text-xs text-slate-700 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleSkill(skill)}
                            className="mt-0.5 rounded border-slate-300 text-[#2563EB]"
                          />
                          <span>{skill}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="cv-custom-skills" className="block text-xs font-semibold text-slate-700 mb-1">
                    Autres compétences réelles (séparées par des virgules)
                  </label>
                  <input
                    id="cv-custom-skills"
                    type="text"
                    value={effectiveDraft.customSkills}
                    onChange={(e) =>
                      onUpdateCvDraft({ ...effectiveDraft, customSkills: e.target.value })
                    }
                    placeholder="Ex. Anglais B1, montage vidéo simple, permis AM"
                    className="w-full min-h-[42px] px-3 py-2 bg-[#F7F8FA] border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label htmlFor="cv-real-exp" className="block text-xs font-semibold text-slate-700 mb-1">
                    Expériences & engagements réels (stage, asso, sport, projets)
                  </label>
                  <textarea
                    id="cv-real-exp"
                    rows={3}
                    value={effectiveDraft.realExperiences}
                    onChange={(e) =>
                      onUpdateCvDraft({ ...effectiveDraft, realExperiences: e.target.value })
                    }
                    placeholder="Ex. Stage d’observation de 3e (5 jours) ; Bénévole kermesse de quartier"
                    className="w-full px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label htmlFor="cv-motivation" className="block text-xs font-semibold text-slate-700 mb-1">
                    Pourquoi ce métier / cette structure ?
                  </label>
                  <textarea
                    id="cv-motivation"
                    rows={2}
                    value={effectiveDraft.motivationReason}
                    onChange={(e) =>
                      onUpdateCvDraft({ ...effectiveDraft, motivationReason: e.target.value })
                    }
                    placeholder="Ex. J’aime comprendre les pannes et travailler en atelier."
                    className="w-full px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
            </section>

            {/* Aperçus CV & Lettre */}
            <div className="lg:col-span-7 space-y-5">
              <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Brouillon de CV structuré
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy('cv', generatedCv)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F7F8FA] border border-slate-200 rounded-lg cursor-pointer"
                    >
                      {copiedId === 'cv' ? <Check className="w-3.5 h-3.5 text-[#059669]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === 'cv' ? 'Copié' : 'Copier'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadTxt(`cv-${effectiveCareerId}.txt`, generatedCv)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Télécharger (.txt)</span>
                    </button>
                  </div>
                </div>
                <pre className="text-xs sm:text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 whitespace-pre-wrap font-sans leading-relaxed">
                  {generatedCv}
                </pre>
              </section>

              <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Modèle de lettre de motivation personnalisée
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy('letter', generatedLetter)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F7F8FA] border border-slate-200 rounded-lg cursor-pointer"
                    >
                      {copiedId === 'letter' ? <Check className="w-3.5 h-3.5 text-[#059669]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === 'letter' ? 'Copié' : 'Copier'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadTxt(`lettre-${effectiveCareerId}.txt`, generatedLetter)}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#2563EB] rounded-lg cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Télécharger (.txt)</span>
                    </button>
                  </div>
                </div>
                <pre className="text-xs sm:text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 whitespace-pre-wrap font-sans leading-relaxed">
                  {generatedLetter}
                </pre>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* ONGLET 3 : Entretien & Contact pro */}
      {activeTab === 'entretien' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#2563EB]" />
              <span>Préparer ton entretien ({targetCareer?.name})</span>
            </h2>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
              {interviewTips.map((tip, i) => (
                <li
                  key={i}
                  className="rounded-xl bg-[#F7F8FA] border border-slate-200/80 p-3.5 flex items-start gap-2.5"
                >
                  <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#2563EB]" />
                <span>Message pour contacter un professionnel</span>
              </h2>
              <button
                type="button"
                onClick={() => handleCopy('outreach', generatedOutreach)}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F7F8FA] border border-slate-200 rounded-xl cursor-pointer"
              >
                {copiedId === 'outreach' ? <Check className="w-3.5 h-3.5 text-[#059669]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 'outreach' ? 'Copié' : 'Copier'}</span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Court, poli et adapté pour un mail, LinkedIn ou un passage sur place :
            </p>
            <pre className="text-xs sm:text-sm text-slate-700 bg-[#F7F8FA] border border-slate-200 rounded-xl p-4 whitespace-pre-wrap font-sans leading-relaxed">
              {generatedOutreach}
            </pre>
          </section>
        </div>
      )}

      {/* ONGLET 4 : Suivi des candidatures */}
      {activeTab === 'suivi' && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateApplication}
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ajouter une entreprise ou un organisme contacté
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nom de l’entreprise / structure *"
                className="lg:col-span-2 min-h-[42px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
              />
              <input
                type="text"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                placeholder="Secteur (ex. Numérique)"
                className="min-h-[42px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
              />
              <select
                aria-label="Type de démarche"
                value={appType}
                onChange={(e) => setAppType(e.target.value as ApplicationType)}
                className="min-h-[42px] px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
              >
                <option value="stage">Stage</option>
                <option value="alternance">Alternance</option>
                <option value="emploi">Emploi / Job</option>
              </select>
              <input
                type="date"
                aria-label="Date de contact"
                value={appDate}
                onChange={(e) => setAppDate(e.target.value)}
                className="min-h-[42px] px-3 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={appNotes}
                onChange={(e) => setAppNotes(e.target.value)}
                placeholder="Note (nom du contact, date de relance, retour…)"
                className="flex-1 min-h-[42px] px-3.5 py-2 text-sm bg-[#F7F8FA] border border-slate-200 rounded-xl"
              />
              <button
                type="submit"
                className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter au suivi</span>
              </button>
            </div>
          </form>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `Toutes (${applications.length})` },
                { id: 'a_contacter', label: 'À contacter' },
                { id: 'envoyee', label: 'Envoyées' },
                { id: 'entretien', label: 'Entretien' },
                { id: 'reponse', label: 'Réponses' },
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
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredApplications.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-600">
              Aucune candidature enregistrée dans ce filtre pour le moment. Commence par noter 2 ou
              3 entreprises locales ci-dessus !
            </div>
          ) : (
            <div className="space-y-3">
              {filteredApplications.map((app) => (
                <article
                  key={app.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 tabular-nums">
                      {app.type.toUpperCase()} · {app.sector} · {app.date}
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {app.company}
                    </h3>
                    {app.notes && <p className="text-xs sm:text-sm text-slate-600">{app.notes}</p>}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Statut pour ${app.company}`}
                      value={app.status}
                      onChange={(e) =>
                        onUpdateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                      }
                      className="min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-semibold bg-[#F7F8FA] border border-slate-200 rounded-xl"
                    >
                      {(Object.keys(APP_STATUS_LABELS) as ApplicationStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {APP_STATUS_LABELS[st]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      aria-label={`Supprimer ${app.company}`}
                      onClick={() => onDeleteApplication(app.id)}
                      className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
