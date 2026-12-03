import React, { useMemo, useState } from 'react';
import {
  FileText,
  Plus,
  Printer,
  Save,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { useToast } from '../context/ToastContext';
import { requestIdentitySuggestions } from '../services/apiService';
import { IdentitySuggestions } from '../types/career';
import { hasMatchingSkill } from '../utils/skillMatching';
import { AiIdentityPanel } from '../components/identity/AiIdentityPanel';
import { ResumePreview } from '../components/identity/ResumePreview';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

/**
 * Module 06: Professional Identity builder, ATS keyword audit, AI optimizer, and printable resume.
 */
export const IdentityPage: React.FC = () => {
  const { state, selectedCareer, agentContext, updateProfile } = useStudent();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'editor' | 'resume'>('editor');
  const [resumeTheme, setResumeTheme] = useState<'classic' | 'modern'>('classic');

  const [form, setForm] = useState({
    name: state.profile.name,
    email: state.profile.email,
    educationLevel: state.profile.educationLevel,
    degree: state.profile.degree,
    branch: state.profile.branch,
    semesterYear: state.profile.semesterYear,
    customHeadline: state.profile.customHeadline,
    about: state.profile.about,
    githubUrl: state.profile.githubUrl,
    linkedinUrl: state.profile.linkedinUrl,
    portfolioUrl: state.profile.portfolioUrl,
    skillsText: state.profile.skills.join(', '),
  });

  const [certDraft, setCertDraft] = useState({ title: '', issuer: '', year: '2026' });
  const [achDraft, setAchDraft] = useState({ title: '', description: '', year: '2026' });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiMode, setAiMode] = useState<'gemini' | 'fallback' | null>(null);
  const [suggestions, setSuggestions] = useState<IdentitySuggestions | null>(null);

  const atsReport = useMemo(() => {
    const resumeCorpus = `${form.about} ${form.customHeadline} ${form.skillsText} ${state.userProjects
      .map((p) => `${p.title} ${p.technologies.join(' ')}`)
      .join(' ')}`.toLowerCase();
    const skillList = form.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const covered: string[] = [];
    const missing: string[] = [];
    for (const req of selectedCareer.requiredTechnicalSkills) {
      if (hasMatchingSkill(skillList, req) || resumeCorpus.includes(req.toLowerCase())) {
        covered.push(req);
      } else {
        missing.push(req);
      }
    }
    const score =
      selectedCareer.requiredTechnicalSkills.length > 0
        ? Math.round((covered.length / selectedCareer.requiredTechnicalSkills.length) * 100)
        : 0;
    return { covered, missing, score };
  }, [form.about, form.customHeadline, form.skillsText, state.userProjects, selectedCareer]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedSkills = form.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateProfile({
      name: form.name.trim(),
      email: form.email.trim(),
      educationLevel: form.educationLevel.trim(),
      degree: form.degree.trim(),
      branch: form.branch.trim(),
      semesterYear: form.semesterYear.trim(),
      customHeadline: form.customHeadline.trim(),
      about: form.about.trim(),
      githubUrl: form.githubUrl.trim(),
      linkedinUrl: form.linkedinUrl.trim(),
      portfolioUrl: form.portfolioUrl.trim(),
      skills: parsedSkills,
    });
    showToast('Professional Identity saved across your resume & AI Agent!');
  };

  const handleAddCert = () => {
    if (!certDraft.title.trim() || !certDraft.issuer.trim()) return;
    updateProfile({
      certifications: [
        ...state.profile.certifications,
        {
          id: `cert-${Date.now()}`,
          title: certDraft.title.trim(),
          issuer: certDraft.issuer.trim(),
          year: certDraft.year.trim() || '2026',
        },
      ],
    });
    showToast('Certification added.');
    setCertDraft({ title: '', issuer: '', year: '2026' });
  };

  const handleRemoveCert = (id: string) => {
    updateProfile({
      certifications: state.profile.certifications.filter((c) => c.id !== id),
    });
  };

  const handleAddAchievement = () => {
    if (!achDraft.title.trim()) return;
    updateProfile({
      achievements: [
        ...state.profile.achievements,
        {
          id: `ach-${Date.now()}`,
          title: achDraft.title.trim(),
          description: achDraft.description.trim(),
          year: achDraft.year.trim() || '2026',
        },
      ],
    });
    showToast('Achievement added.');
    setAchDraft({ title: '', description: '', year: '2026' });
  };

  const handleRemoveAchievement = (id: string) => {
    updateProfile({
      achievements: state.profile.achievements.filter((a) => a.id !== id),
    });
  };

  const handleGenerateAISuggestions = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const res = await requestIdentitySuggestions(agentContext);
      setSuggestions(res.suggestions);
      setAiMode(res.mode);
      showToast('AI Identity suggestions ready!');
    } catch (err) {
      setAiMode('fallback');
      setAiError(
        `Backend unreachable (${err instanceof Error ? err.message : 'offline'}). Showing local grounded suggestions.`
      );
      const skillsList = state.profile.skills.length > 0 ? state.profile.skills : ['Problem Solving'];
      setSuggestions({
        headlines: [
          `Aspiring ${selectedCareer.title} | ${state.profile.degree} (${state.profile.branch}) | ${skillsList.slice(0, 3).join(' • ')}`,
          `${state.profile.branch} Student | Building ${selectedCareer.title} Projects`,
        ],
        professionalSummary: `${state.profile.degree} student in ${state.profile.branch} (${state.profile.semesterYear}) focused on ${selectedCareer.title}. Core skills include ${skillsList.slice(0, 5).join(', ')}.`,
        aboutSection: `Hi, I'm ${state.profile.name || 'a student'} studying ${state.profile.degree} in ${state.profile.branch}. I am building practical skills and portfolio projects toward becoming a ${selectedCareer.title}.`,
        skillsPresentation: `Group your skills by Languages, Frameworks, and Tools, placing ${skillsList.slice(0, 3).join(', ')} first.`,
        resumeTips: [
          'Keep bullet points strictly factual with Problem -> Stack -> Outcome.',
          'Ensure GitHub and LinkedIn links are clickable in your resume header.',
        ],
      });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="blue">Module 06 • Professional Identity</Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Profile Builder, ATS Check &amp; Printable Resume
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Strictly grounded in your real skills, projects, and credentials — never fabricated.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Identity workspace mode" className="inline-flex rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'editor'}
              onClick={() => setActiveTab('editor')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === 'editor' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Profile &amp; AI Optimizer
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'resume'}
              onClick={() => setActiveTab('resume')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === 'resume' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume Preview
            </button>
          </div>
          {activeTab === 'resume' && (
            <>
              <select
                aria-label="Resume template style"
                value={resumeTheme}
                onChange={(e) => setResumeTheme(e.target.value as 'classic' | 'modern')}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="classic">Classic Executive</option>
                <option value="modern">Modern Tech Split</option>
              </select>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Print / Save PDF
              </button>
            </>
          )}
        </div>
      </div>

      {activeTab === 'editor' ? (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">Core Identity &amp; Links</h3>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 active:scale-[0.98]"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" /> Save Changes
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="id-name" className="mb-1 block text-xs font-medium text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="id-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="id-email" className="mb-1 block text-xs font-medium text-slate-300">
                      Email
                    </label>
                    <input
                      id="id-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="student@university.edu"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="id-degree" className="mb-1 block text-xs font-medium text-slate-300">
                      Degree
                    </label>
                    <input
                      id="id-degree"
                      type="text"
                      value={form.degree}
                      onChange={(e) => setForm({ ...form, degree: e.target.value })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="id-branch" className="mb-1 block text-xs font-medium text-slate-300">
                      Branch / Major
                    </label>
                    <input
                      id="id-branch"
                      type="text"
                      value={form.branch}
                      onChange={(e) => setForm({ ...form, branch: e.target.value })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="id-headline" className="mb-1 block text-xs font-medium text-slate-300">
                    Professional / LinkedIn Headline
                  </label>
                  <input
                    id="id-headline"
                    type="text"
                    value={form.customHeadline}
                    onChange={(e) => setForm({ ...form, customHeadline: e.target.value })}
                    placeholder={`e.g., ${form.degree} Student | Aspiring ${selectedCareer.title}`}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="id-about" className="mb-1 block text-xs font-medium text-slate-300">
                    About / Professional Summary
                  </label>
                  <textarea
                    id="id-about"
                    rows={4}
                    value={form.about}
                    onChange={(e) => setForm({ ...form, about: e.target.value })}
                    placeholder="Write a concise summary of your academic background, skills, and projects..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="id-skills" className="mb-1 block text-xs font-medium text-slate-300">
                    Skills (comma-separated)
                  </label>
                  <input
                    id="id-skills"
                    type="text"
                    value={form.skillsText}
                    onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="id-github" className="mb-1 block text-xs font-medium text-slate-300">
                      GitHub URL
                    </label>
                    <input
                      id="id-github"
                      type="url"
                      value={form.githubUrl}
                      onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                      placeholder="https://github.com/username"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="id-linkedin" className="mb-1 block text-xs font-medium text-slate-300">
                      LinkedIn URL
                    </label>
                    <input
                      id="id-linkedin"
                      type="url"
                      value={form.linkedinUrl}
                      onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="id-portfolio" className="mb-1 block text-xs font-medium text-slate-300">
                      Portfolio URL
                    </label>
                    <input
                      id="id-portfolio"
                      type="url"
                      value={form.portfolioUrl}
                      onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                      placeholder="https://yoursite.com"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </form>
            </Card>

            <div className="grid gap-5 sm:grid-cols-2">
              <Card>
                <h3 className="text-sm font-bold text-white">Certifications</h3>
                <div className="mt-3 space-y-2">
                  <input
                    aria-label="Certification title"
                    type="text"
                    value={certDraft.title}
                    onChange={(e) => setCertDraft({ ...certDraft, title: e.target.value })}
                    placeholder="Certification title"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      aria-label="Certification issuer"
                      type="text"
                      value={certDraft.issuer}
                      onChange={(e) => setCertDraft({ ...certDraft, issuer: e.target.value })}
                      placeholder="Issuer (e.g., Coursera)"
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                    <input
                      aria-label="Certification year"
                      type="text"
                      value={certDraft.year}
                      onChange={(e) => setCertDraft({ ...certDraft, year: e.target.value })}
                      placeholder="Year"
                      className="w-16 rounded-xl border border-slate-700 bg-slate-900/80 px-2 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddCert}
                      aria-label="Add certification"
                      className="rounded-xl bg-blue-600 px-2.5 text-white hover:bg-blue-500"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {state.profile.certifications.length === 0 ? (
                    <p className="text-xs text-slate-500">No certifications added yet.</p>
                  ) : (
                    state.profile.certifications.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-slate-100">{c.title}</div>
                          <div className="text-slate-400">
                            {c.issuer} • {c.year}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveCert(c.id)}
                          aria-label={`Remove certification ${c.title}`}
                          className="text-slate-500 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-bold text-white">Achievements</h3>
                <div className="mt-3 space-y-2">
                  <input
                    aria-label="Achievement title"
                    type="text"
                    value={achDraft.title}
                    onChange={(e) => setAchDraft({ ...achDraft, title: e.target.value })}
                    placeholder="Achievement title"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      aria-label="Achievement description"
                      type="text"
                      value={achDraft.description}
                      onChange={(e) => setAchDraft({ ...achDraft, description: e.target.value })}
                      placeholder="Short factual detail"
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddAchievement}
                      aria-label="Add achievement"
                      className="rounded-xl bg-blue-600 px-2.5 text-white hover:bg-blue-500"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {state.profile.achievements.length === 0 ? (
                    <p className="text-xs text-slate-500">No achievements added yet.</p>
                  ) : (
                    state.profile.achievements.map((a) => (
                      <div
                        key={a.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs"
                      >
                        <div>
                          <div className="font-semibold text-slate-100">{a.title}</div>
                          {a.description && <div className="text-slate-400">{a.description}</div>}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAchievement(a.id)}
                          aria-label={`Remove achievement ${a.title}`}
                          className="text-slate-500 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>
          </div>

          <AiIdentityPanel
            selectedCareer={selectedCareer}
            atsReport={atsReport}
            aiLoading={aiLoading}
            aiError={aiError}
            aiMode={aiMode}
            suggestions={suggestions}
            onGenerate={handleGenerateAISuggestions}
            onApplyHeadline={(hl) => {
              setForm((f) => ({ ...f, customHeadline: hl }));
              updateProfile({ customHeadline: hl });
              showToast('Headline applied!');
            }}
            onApplySummary={(summary) => {
              setForm((f) => ({ ...f, about: summary }));
              updateProfile({ about: summary });
              showToast('Summary applied to About & Resume!');
            }}
          />
        </div>
      ) : (
        <ResumePreview
          profile={state.profile}
          selectedCareer={selectedCareer}
          projects={state.userProjects}
          theme={resumeTheme}
        />
      )}
    </div>
  );
};
