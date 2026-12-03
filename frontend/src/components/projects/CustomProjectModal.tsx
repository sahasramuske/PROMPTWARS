import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ExperienceLevel, ProjectStatus } from '../../types/career';

interface CustomProjectModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (project: {
    title: string;
    description: string;
    technologies: string[];
    difficulty: ExperienceLevel;
    githubUrl: string;
    demoUrl: string;
    status: ProjectStatus;
  }) => void;
}

/**
 * Accessible modal dialog for logging a custom student portfolio build.
 */
export const CustomProjectModal: React.FC<CustomProjectModalProps> = ({
  open,
  onClose,
  onSave,
}) => {
  const [formError, setFormError] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('');
  const [difficulty, setDifficulty] = useState<ExperienceLevel>('Beginner');
  const [githubUrl, setGithubUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('In Progress');

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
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

    onSave({
      title: title.trim(),
      description: description.trim(),
      technologies,
      difficulty,
      githubUrl: githubUrl.trim(),
      demoUrl: demoUrl.trim(),
      status,
    });

    setTitle('');
    setDescription('');
    setTechInput('');
    setGithubUrl('');
    setDemoUrl('');
    setStatus('In Progress');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="animate-scale-in glass-card w-full max-w-lg rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h3 id="custom-project-modal-title" className="text-lg font-bold text-white">
            Add Project to Portfolio
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {formError && (
          <div
            role="alert"
            className="mt-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
          >
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label htmlFor="proj-title" className="mb-1 block text-xs font-medium text-slate-300">
              Project Title *
            </label>
            <input
              id="proj-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Smart Resume Keyword Analyzer"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="proj-desc" className="mb-1 block text-xs font-medium text-slate-300">
              Description *
            </label>
            <textarea
              id="proj-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What problem does it solve and what did you implement?"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="proj-tech" className="mb-1 block text-xs font-medium text-slate-300">
              Technologies * (comma-separated)
            </label>
            <input
              id="proj-tech"
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="e.g., Python, FastAPI, React, Docker"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="proj-difficulty" className="mb-1 block text-xs font-medium text-slate-300">
                Difficulty
              </label>
              <select
                id="proj-difficulty"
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
              <label htmlFor="proj-status" className="mb-1 block text-xs font-medium text-slate-300">
                Completion Status
              </label>
              <select
                id="proj-status"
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
              <label htmlFor="proj-github" className="mb-1 block text-xs font-medium text-slate-300">
                GitHub URL
              </label>
              <input
                id="proj-github"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="proj-demo" className="mb-1 block text-xs font-medium text-slate-300">
                Live Demo URL
              </label>
              <input
                id="proj-demo"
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
              onClick={onClose}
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
  );
};
