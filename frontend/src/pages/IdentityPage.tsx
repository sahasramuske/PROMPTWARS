import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  FileCheck2,
  FileText,
  Github,
  Globe,
  Linkedin,
  Plus,
  Printer,
  Save,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useStudent } from '../context/StudentContext';
import { useToast } from '../context/ToastContext';
import { requestIdentitySuggestions } from '../services/apiService';
import { IdentitySuggestions } from '../types/career';
import { hasMatchingSkill } from '../utils/skillMatching';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';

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
            Profile Builder, ATS Check & Printable Resume
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Strictly grounded in your real skills, projects, and credentials — never fabricated.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('editor')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === 'editor' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Profile & AI Optimizer
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('resume')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                activeTab === 'resume' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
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
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </>
          )}
        </div>
      </div>

      {activeTab === 'editor' ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left 2 Columns: Editable Profile Form */}
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">Core Identity & Links</h3>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 active:scale-[0.98]"
                  >
                    <Save className="h-3.5 w-3.5" /> Save Changes
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">Full Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="student@university.edu"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">Degree</label>
                    <input
                      type="text"
                      value={form.degree}
                      onChange={(e) => setForm({ ...form, degree: e.target.value })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">Branch / Major</label>
                    <input
                      type="text"
                      value={form.branch}
                      onChange={(e) => setForm({ ...form, branch: e.target.value })}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Professional / LinkedIn Headline
                  </label>
                  <input
                    type="text"
                    value={form.customHeadline}
                    onChange={(e) => setForm({ ...form, customHeadline: e.target.value })}
                    placeholder={`e.g., ${form.degree} Student | Aspiring ${selectedCareer.title}`}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    About / Professional Summary
                  </label>
                  <textarea
                    rows={4}
                    value={form.about}
                    onChange={(e) => setForm({ ...form, about: e.target.value })}
                    placeholder="Write a concise summary of your academic background, skills, and projects..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.skillsText}
                    onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">GitHub URL</label>
                    <input
                      type="url"
                      value={form.githubUrl}
                      onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                      placeholder="https://github.com/username"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">LinkedIn URL</label>
                    <input
                      type="url"
                      value={form.linkedinUrl}
                      onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-300">Portfolio URL</label>
                    <input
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

            {/* Certifications & Achievements */}
            <div className="grid gap-5 sm:grid-cols-2">
              <Card>
                <h3 className="text-sm font-bold text-white">Certifications</h3>
                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={certDraft.title}
                    onChange={(e) => setCertDraft({ ...certDraft, title: e.target.value })}
                    placeholder="Certification title"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={certDraft.issuer}
                      onChange={(e) => setCertDraft({ ...certDraft, issuer: e.target.value })}
                      placeholder="Issuer (e.g., Coursera)"
                      className="flex-1 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                    />
                    <input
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
                      <Plus className="h-4 w-4" />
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
                          aria-label="Remove certification"
                          className="text-slate-500 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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
                    type="text"
                    value={achDraft.title}
                    onChange={(e) => setAchDraft({ ...achDraft, title: e.target.value })}
                    placeholder="Achievement title"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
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
                      <Plus className="h-4 w-4" />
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
                          aria-label="Remove achievement"
                          className="text-slate-500 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>
          </div>

          {/* Right Column: ATS Keyword Checker + AI Identity Assistant */}
          <div className="space-y-5">
            <Card className="border-emerald-500/20">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-5 w-5 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">Target-Role ATS Check</h3>
                  <p className="text-[11px] text-slate-400">
                    Against {selectedCareer.title} keywords
                  </p>
                </div>
              </div>

              <div className="mt-3">
                <ProgressBar
                  value={atsReport.score}
                  label={`${atsReport.covered.length} of ${selectedCareer.requiredTechnicalSkills.length} keywords present`}
                  colorClass="from-emerald-500 to-blue-500"
                />
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {atsReport.covered.map((k) => (
                  <Badge key={k} variant="emerald">
                    <CheckCircle2 className="h-3 w-3" /> {k}
                  </Badge>
                ))}
                {atsReport.missing.slice(0, 4).map((k) => (
                  <Badge key={k} variant="amber">
                    Missing: {k}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="h-fit border-violet-500/25">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-400" />
                <div>
                  <h3 className="text-base font-bold text-white">AI Identity Optimizer</h3>
                  <p className="text-xs text-slate-400">
                    Drafts headlines & summaries from your real CareerOS data
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={aiLoading}
                onClick={handleGenerateAISuggestions}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:from-blue-500 hover:to-violet-500 disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                {aiLoading ? 'Generating Suggestions...' : 'Generate AI Suggestions'}
              </button>

              {aiMode && (
                <div className="mt-3">
                  <Badge variant={aiMode === 'gemini' ? 'emerald' : 'violet'}>
                    {aiMode === 'gemini' ? 'Gemini AI Mode' : 'Rule-Based Fallback Mode'}
                  </Badge>
                </div>
              )}

              {aiError && (
                <p className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[11px] text-amber-200">
                  {aiError}
                </p>
              )}

              {suggestions ? (
                <div className="mt-4 space-y-4 text-xs">
                  <div>
                    <div className="font-semibold text-blue-300">LinkedIn Headline Ideas</div>
                    <div className="mt-1.5 space-y-1.5">
                      {suggestions.headlines.map((hl) => (
                        <div
                          key={hl}
                          className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5"
                        >
                          <p className="text-slate-200">{hl}</p>
                          <button
                            type="button"
                            onClick={() => {
                              setForm((f) => ({ ...f, customHeadline: hl }));
                              updateProfile({ customHeadline: hl });
                              showToast('Headline applied!');
                            }}
                            className="mt-1.5 text-[11px] font-semibold text-blue-400 hover:text-blue-300"
                          >
                            Apply Headline
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold text-blue-300">Professional Summary</div>
                    <div className="mt-1.5 rounded-xl border border-slate-800 bg-slate-900/70 p-2.5">
                      <p className="leading-relaxed text-slate-200">
                        {suggestions.professionalSummary}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setForm((f) => ({ ...f, about: suggestions.professionalSummary }));
                          updateProfile({ about: suggestions.professionalSummary });
                          showToast('Summary applied to About & Resume!');
                        }}
                        className="mt-1.5 text-[11px] font-semibold text-blue-400 hover:text-blue-300"
                      >
                        Apply to About / Resume
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold text-blue-300">Skills Presentation</div>
                    <p className="mt-1 text-slate-300">{suggestions.skillsPresentation}</p>
                  </div>

                  <div>
                    <div className="font-semibold text-blue-300">Resume Content Tips</div>
                    <ul className="mt-1 space-y-1 text-slate-400">
                      {suggestions.resumeTips.map((tip) => (
                        <li key={tip} className="flex items-start gap-1.5">
                          <Award className="mt-0.5 h-3 w-3 shrink-0 text-violet-400" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-xs leading-relaxed text-slate-400">
                  Click &ldquo;Generate AI Suggestions&rdquo; to craft tailored LinkedIn headlines,
                  an About summary, and resume tips grounded strictly in your saved skills and
                  projects.
                </p>
              )}
            </Card>
          </div>
        </div>
      ) : (
        /* Clean Printable Resume Preview with Theme Selector */
        <div className="print-resume mx-auto max-w-4xl rounded-2xl border border-slate-700/80 bg-white p-8 text-slate-900 shadow-2xl sm:p-10">
          {resumeTheme === 'classic' ? (
            <>
              <div className="border-b border-slate-300 pb-4">
                <h1 className="text-2xl font-bold text-slate-900">
                  {state.profile.name || 'Your Name'}
                </h1>
                <p className="mt-0.5 text-sm font-medium text-blue-700">
                  {state.profile.customHeadline ||
                    `${state.profile.degree} (${state.profile.branch}) • Target: ${selectedCareer.title}`}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  {state.profile.email && <span>{state.profile.email}</span>}
                  {state.profile.githubUrl && (
                    <a href={state.profile.githubUrl} className="inline-flex items-center gap-1 underline">
                      <Github className="h-3 w-3" /> GitHub
                    </a>
                  )}
                  {state.profile.linkedinUrl && (
                    <a href={state.profile.linkedinUrl} className="inline-flex items-center gap-1 underline">
                      <Linkedin className="h-3 w-3" /> LinkedIn
                    </a>
                  )}
                  {state.profile.portfolioUrl && (
                    <a href={state.profile.portfolioUrl} className="inline-flex items-center gap-1 underline">
                      <Globe className="h-3 w-3" /> Portfolio
                    </a>
                  )}
                </div>
              </div>

              {state.profile.about && (
                <section className="mt-5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Professional Summary
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                    {state.profile.about}
                  </p>
                </section>
              )}

              <section className="mt-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Education
                </h2>
                <div className="mt-1.5 flex flex-wrap justify-between text-sm">
                  <div>
                    <span className="font-semibold text-slate-900">
                      {state.profile.degree} in {state.profile.branch}
                    </span>
                    <div className="text-xs text-slate-600">{state.profile.educationLevel}</div>
                  </div>
                  <span className="text-xs font-medium text-slate-600">
                    {state.profile.semesterYear}
                  </span>
                </div>
              </section>

              <section className="mt-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Technical Skills
                </h2>
                <p className="mt-1.5 text-sm text-slate-800">
                  {state.profile.skills.length > 0
                    ? state.profile.skills.join(' • ')
                    : 'Add skills in Profile Editor'}
                </p>
              </section>

              <section className="mt-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Projects
                </h2>
                {state.userProjects.length === 0 ? (
                  <p className="mt-1.5 text-xs text-slate-500">
                    No portfolio projects added yet (add projects in Build & Showcase).
                  </p>
                ) : (
                  <div className="mt-2 space-y-3">
                    {state.userProjects.map((p) => (
                      <div key={p.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {p.title}{' '}
                            <span className="text-xs font-normal text-slate-500">({p.status})</span>
                          </span>
                          <span className="text-xs text-slate-600">
                            {p.technologies.join(', ')}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                          {p.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {(state.profile.certifications.length > 0 ||
                state.profile.achievements.length > 0) && (
                <section className="mt-5 grid gap-5 sm:grid-cols-2">
                  {state.profile.certifications.length > 0 && (
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Certifications
                      </h2>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
                        {state.profile.certifications.map((c) => (
                          <li key={c.id}>
                            <strong>{c.title}</strong> — {c.issuer} ({c.year})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {state.profile.achievements.length > 0 && (
                    <div>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Achievements
                      </h2>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
                        {state.profile.achievements.map((a) => (
                          <li key={a.id}>
                            <strong>{a.title}</strong>
                            {a.description ? `: ${a.description}` : ''}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              )}
            </>
          ) : (
            /* Modern Tech Split Layout */
            <div className="grid gap-8 md:grid-cols-3">
              <div className="space-y-5 border-b border-slate-200 pb-5 md:border-b-0 md:border-r md:pr-6 md:pb-0">
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900">
                    {state.profile.name || 'Your Name'}
                  </h1>
                  <p className="mt-1 text-xs font-semibold text-blue-700">
                    {selectedCareer.title}
                  </p>
                </div>

                <div className="space-y-1 text-xs text-slate-600">
                  {state.profile.email && <div>{state.profile.email}</div>}
                  {state.profile.githubUrl && <div>GitHub: {state.profile.githubUrl}</div>}
                  {state.profile.linkedinUrl && <div>LinkedIn: {state.profile.linkedinUrl}</div>}
                </div>

                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Education
                  </h2>
                  <div className="mt-1 text-xs font-semibold text-slate-900">
                    {state.profile.degree} • {state.profile.branch}
                  </div>
                  <div className="text-xs text-slate-600">{state.profile.semesterYear}</div>
                </div>

                <div>
                  <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Skills
                  </h2>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {state.profile.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-slate-300 bg-slate-100 px-2 py-0.5 text-[11px] text-slate-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5 md:col-span-2">
                {state.profile.about && (
                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Summary
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-800">
                      {state.profile.about}
                    </p>
                  </section>
                )}

                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Projects
                  </h2>
                  <div className="mt-2 space-y-3">
                    {state.userProjects.map((p) => (
                      <div key={p.id} className="border-l-2 border-blue-600 pl-3">
                        <div className="text-sm font-bold text-slate-900">{p.title}</div>
                        <div className="text-[11px] font-medium text-slate-500">
                          {p.technologies.join(' • ')} ({p.status})
                        </div>
                        <p className="mt-1 text-xs text-slate-700">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {(state.profile.certifications.length > 0 ||
                  state.profile.achievements.length > 0) && (
                  <section>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Credentials & Achievements
                    </h2>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
                      {state.profile.certifications.map((c) => (
                        <li key={c.id}>
                          • <strong>{c.title}</strong> ({c.issuer}, {c.year})
                        </li>
                      ))}
                      {state.profile.achievements.map((a) => (
                        <li key={a.id}>
                          • <strong>{a.title}</strong>
                          {a.description ? ` — ${a.description}` : ''}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
