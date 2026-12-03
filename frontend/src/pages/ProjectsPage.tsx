import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Columns3,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  LayoutGrid,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { PROJECT_TEMPLATES } from '../data/projectTemplates';
import { useStudent } from '../context/StudentContext';
import { useToast } from '../context/ToastContext';
import { ExperienceLevel, ProjectStatus, ProjectTemplate } from '../types/career';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';

const KANBAN_COLUMNS: { status: ProjectStatus; title: string; accent: string }[] = [
  { status: 'Planned', title: 'Planned', accent: 'border-slate-700' },
  { status: 'In Progress', title: 'In Progress', accent: 'border-blue-500/40' },
  { status: 'Completed', title: 'Completed', accent: 'border-emerald-500/40' },
];

export const ProjectsPage: React.FC = () => {
  const {
    state,
    selectedCareer,
    addProject,
    updateProjectStatus,
    toggleProjectMilestone,
    deleteProject,
  } = useStudent();
  const { showToast } = useToast();

  const [portfolioView, setPortfolioView] = useState<'grid' | 'kanban'>('grid');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | ExperienceLevel>('all');
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('');
  const [difficulty, setDifficulty] = useState<ExperienceLevel>('Beginner');
  const [githubUrl, setGithubUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('In Progress');

  const recommendedTemplates = useMemo(() => {
    return PROJECT_TEMPLATES.filter((tpl) => {
      if (difficultyFilter !== 'all' && tpl.difficulty !== difficultyFilter) return false;
      return true;
    }).sort((a, b) => {
      const aMatch = a.careerIds.includes(selectedCareer.id) ? 1 : 0;
      const bMatch = b.careerIds.includes(selectedCareer.id) ? 1 : 0;
      return bMatch - aMatch;
    });
  }, [difficultyFilter, selectedCareer.id]);

  const handleAdoptTemplate = (tpl: ProjectTemplate) => {
    addProject({
      title: tpl.title,
      description: tpl.description,
      problemStatement: tpl.problemStatement,
      technologies: tpl.technologies,
      difficulty: tpl.difficulty,
      githubUrl: tpl.starterRepoUrl,
      demoUrl: '',
      status: 'In Progress',
      milestones: tpl.milestones.map((m, idx) => ({
        id: `m-${Date.now()}-${idx}`,
        title: m,
        completed: false,
      })),
      templateId: tpl.id,
    });
    showToast(`Added "${tpl.title}" to your portfolio!`);
  };

  const handleCreateCustomProject = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!title.trim() || !description.trim()) {
      setFormError('Project title and description are required.');
      return;
    }
    const technologies = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (technologies.length === 0) {
      setFormError('Add at least one technology (comma-separated).');
      return;
    }

    addProject({
      title: title.trim(),
      description: description.trim(),
      technologies,
      difficulty,
      githubUrl: githubUrl.trim(),
      demoUrl: demoUrl.trim(),
      status,
      milestones: [
        { id: `cm-1-${Date.now()}`, title: 'Define architecture & MVP scope', completed: status === 'Completed' },
        { id: `cm-2-${Date.now()}`, title: 'Build core features & tests', completed: status === 'Completed' },
        { id: `cm-3-${Date.now()}`, title: 'Publish GitHub README & demo', completed: status === 'Completed' },
      ],
    });

    showToast(`Project "${title.trim()}" added!`);
    setTitle('');
    setDescription('');
    setTechInput('');
    setGithubUrl('');
    setDemoUrl('');
    setStatus('In Progress');
    setShowModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="emerald">Module 04 • Build & Showcase</Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Project Portfolio & Guided Builds
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Turn skills into tangible proof. Completed projects automatically boost your
            readiness score and populate your Professional Identity resume.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          Add Custom Project
        </button>
      </div>

      {/* Portfolio Showcase Section */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white">
              My Portfolio Showcase ({state.userProjects.length})
            </h3>
            <span className="text-xs text-slate-400">
              {state.userProjects.filter((p) => p.status === 'Completed').length} completed •{' '}
              {state.userProjects.filter((p) => p.status === 'In Progress').length} in progress
            </span>
          </div>

          {state.userProjects.length > 0 && (
            <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/75 p-1">
              <button
                type="button"
                onClick={() => setPortfolioView('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  portfolioView === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Grid
              </button>
              <button
                type="button"
                onClick={() => setPortfolioView('kanban')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  portfolioView === 'kanban'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" /> Kanban Board
              </button>
            </div>
          )}
        </div>

        {state.userProjects.length === 0 ? (
          <EmptyState
            icon={FolderGit2}
            title="Your Portfolio Is Empty"
            description="Adopt one of the AI-curated project blueprints below or add your own existing GitHub project."
            actionLabel="Add Custom Project"
            onAction={() => setShowModal(true)}
          />
        ) : portfolioView === 'grid' ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {state.userProjects.map((project) => {
              const doneMilestones = project.milestones.filter((m) => m.completed).length;
              const pct =
                project.milestones.length > 0
                  ? Math.round((doneMilestones / project.milestones.length) * 100)
                  : project.status === 'Completed'
                    ? 100
                    : 0;
              return (
                <Card key={project.id} hover className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            project.status === 'Completed'
                              ? 'emerald'
                              : project.status === 'In Progress'
                                ? 'blue'
                                : 'slate'
                          }
                        >
                          {project.status}
                        </Badge>
                        <Badge variant="violet">{project.difficulty}</Badge>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Update project status"
                          value={project.status}
                          onChange={(e) => {
                            const nextStatus = e.target.value as ProjectStatus;
                            updateProjectStatus(project.id, nextStatus);
                            showToast(`Moved "${project.title}" to ${nextStatus}`, 'info');
                          }}
                          className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
                        >
                          <option value="Planned">Planned</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteProject(project.id)}
                          aria-label="Delete project"
                          className="rounded-lg p-1 text-slate-500 hover:bg-rose-500/10 hover:text-rose-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <h4 className="mt-3 text-lg font-bold text-white">{project.title}</h4>
                    <p className="mt-1.5 text-sm text-slate-300">{project.description}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="slate">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {project.milestones.length > 0 && (
                      <div className="mt-4 space-y-2 border-t border-slate-800/80 pt-3">
                        <ProgressBar
                          value={pct}
                          size="sm"
                          label={`Implementation Milestones (${doneMilestones}/${project.milestones.length})`}
                        />
                        {project.milestones.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => toggleProjectMilestone(project.id, m.id)}
                            className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left text-xs transition hover:bg-slate-800/60"
                          >
                            {m.completed ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                            )}
                            <span
                              className={
                                m.completed ? 'text-slate-500 line-through' : 'text-slate-200'
                              }
                            >
                              {m.title}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-3 text-xs">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-blue-400 hover:text-blue-300"
                      >
                        <Github className="h-3.5 w-3.5" /> GitHub Repo
                      </a>
                    ) : (
                      <span className="text-slate-500">No GitHub URL added</span>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-emerald-400 hover:text-emerald-300"
                      >
                        <Globe className="h-3.5 w-3.5" /> Live Demo
                      </a>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          /* Kanban Board View */
          <div className="grid gap-4 lg:grid-cols-3">
            {KANBAN_COLUMNS.map((col) => {
              const colProjects = state.userProjects.filter((p) => p.status === col.status);
              return (
                <div
                  key={col.status}
                  className={`glass-card rounded-2xl border-t-2 p-4 ${col.accent}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      {col.title}
                    </span>
                    <Badge variant="slate">{colProjects.length}</Badge>
                  </div>

                  <div className="space-y-3">
                    {colProjects.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500">
                        No {col.title.toLowerCase()} projects
                      </div>
                    ) : (
                      colProjects.map((project) => {
                        const doneM = project.milestones.filter((m) => m.completed).length;
                        return (
                          <div
                            key={project.id}
                            className="rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 transition hover:border-blue-500/40"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <Badge variant="violet">{project.difficulty}</Badge>
                              <span className="font-mono text-[11px] text-slate-400">
                                {doneM}/{project.milestones.length} steps
                              </span>
                            </div>
                            <div className="mt-2 text-sm font-semibold text-white">
                              {project.title}
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {project.technologies.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-800 pt-2">
                              {(['Planned', 'In Progress', 'Completed'] as ProjectStatus[])
                                .filter((s) => s !== project.status)
                                .map((targetStatus) => (
                                  <button
                                    key={targetStatus}
                                    type="button"
                                    onClick={() => {
                                      updateProjectStatus(project.id, targetStatus);
                                      showToast(`Moved "${project.title}" to ${targetStatus}`, 'info');
                                    }}
                                    className="rounded-lg border border-slate-700 bg-slate-800/80 px-2 py-1 text-[10px] font-medium text-slate-200 hover:border-blue-500/40 hover:text-white"
                                  >
                                    → {targetStatus}
                                  </button>
                                ))}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recommended Project Ideas */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-400" />
            <div>
              <h3 className="text-lg font-bold text-white">
                AI-Suggested Project Blueprints
              </h3>
              <p className="text-xs text-slate-400">
                Prioritized for your target goal ({selectedCareer.title})
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/70 p-1">
            {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficultyFilter(lvl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  difficultyFilter === lvl
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {recommendedTemplates.map((tpl) => {
            const isAligned = tpl.careerIds.includes(selectedCareer.id);
            const alreadyAdopted = state.userProjects.some((p) => p.templateId === tpl.id);

            return (
              <Card key={tpl.id} hover className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="violet">{tpl.difficulty}</Badge>
                      {isAligned && <Badge variant="blue">Matches {selectedCareer.title}</Badge>}
                    </div>
                    <a
                      href={tpl.starterRepoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-blue-300"
                    >
                      Reference Topics <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <h4 className="mt-3 text-base font-bold text-white">{tpl.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{tpl.description}</p>

                  <div className="mt-3 rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Problem Statement
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{tpl.problemStatement}</p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {tpl.technologies.map((tech) => (
                      <Badge key={tech} variant="slate">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-3">
                    <div className="text-xs font-semibold text-slate-300">Expected Outcomes:</div>
                    <ul className="mt-1 space-y-1 text-xs text-slate-400">
                      {tpl.expectedOutcomes.map((out) => (
                        <li key={out} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4 pt-2">
                  <button
                    type="button"
                    disabled={alreadyAdopted}
                    onClick={() => handleAdoptTemplate(tpl)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {alreadyAdopted ? 'Added to Portfolio' : 'Start Building & Track Milestones'}
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Add Custom Project Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="animate-scale-in glass-card w-full max-w-lg rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Add Project to Portfolio</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateCustomProject} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Project Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Smart Resume Keyword Analyzer"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Description *
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What problem does it solve and what did you implement?"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">
                  Technologies * (comma-separated)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="e.g., Python, FastAPI, React, Docker"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as ExperienceLevel)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Completion Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    <option value="Planned">Planned</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
