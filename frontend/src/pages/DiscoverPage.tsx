import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  Layers,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import Stepper, { Step } from '../components/reactbits/Stepper';
import {
  NON_TECHNICAL_INTEREST_OPTIONS,
  SKILL_SUGGESTION_GROUPS,
  TECHNICAL_INTEREST_OPTIONS,
} from '../data/careers';
import { CareerMatchGrid } from '../components/discover/CareerMatchGrid';
import { useStudent } from '../context/StudentContext';
import { evaluateCareerMatches } from '../services/intelligenceEngine';
import { ExperienceLevel, StudentProfile, WorkStyle } from '../types/career';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

const WORK_STYLES: WorkStyle[] = [
  'Building Products & Systems',
  'Research & Experimentation',
  'Visual Design & User Empathy',
  'Security & Infrastructure',
  'Strategy & Cross-Functional Leadership',
];

const EDUCATION_LEVELS = [
  'High School / Pre-University',
  'Undergraduate (Bachelor’s)',
  'Postgraduate (Master’s / MCA)',
  'Bootcamp / Self-Taught',
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = ['Beginner', 'Intermediate', 'Advanced'];

export const DiscoverPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, completeAssessment, selectTargetCareer } = useStudent();

  const [viewMode, setViewMode] = useState<'results' | 'wizard'>(
    state.assessmentCompleted ? 'results' : 'wizard'
  );
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [customSkill, setCustomSkill] = useState('');
  const [explorerFilter, setExplorerFilter] = useState<'recommended' | 'all'>('recommended');

  const [draft, setDraft] = useState<StudentProfile>(() => ({
    ...state.profile,
  }));

  const previewMatches = evaluateCareerMatches(draft);

  const toggleItem = (field: 'technicalInterests' | 'nonTechnicalInterests' | 'skills', value: string) => {
    setDraft((prev) => {
      const list = prev[field];
      const exists = list.includes(value);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== value) : [...list, value],
      };
    });
  };

  const handleAddCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (!trimmed) return;
    if (!draft.skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setDraft((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    }
    setCustomSkill('');
  };

  const validateStepForContinue = (e: React.MouseEvent<HTMLButtonElement>) => {
    setError('');
    if (step === 1) {
      if (!draft.name.trim()) {
        e.preventDefault();
        setError('Please enter your name to personalize your profile.');
        return;
      }
      if (!draft.degree.trim() || !draft.branch.trim()) {
        e.preventDefault();
        setError('Please specify your degree and branch / major.');
        return;
      }
    }
    if (step === 2 && draft.technicalInterests.length === 0) {
      e.preventDefault();
      setError('Select at least one technical interest so CareerOS can match career paths.');
    }
  };

  const handleFinishAssessment = () => {
    const topMatch = previewMatches[0]?.career.id || 'ai-engineer';
    completeAssessment(draft, draft.selectedCareerId || topMatch);
    setViewMode('results');
    setExplorerFilter('recommended');
  };

  const handleSelectCareerAndGoRoadmap = (careerId: string) => {
    selectTargetCareer(careerId);
    navigate('/roadmap');
  };

  if (viewMode === 'results') {
    const liveMatches = evaluateCareerMatches(state.profile);
    return (
      <CareerMatchGrid
        profile={state.profile}
        liveMatches={liveMatches}
        explorerFilter={explorerFilter}
        onFilterChange={setExplorerFilter}
        onRetakeAssessment={() => {
          setDraft({ ...state.profile });
          setStep(1);
          setViewMode('wizard');
        }}
        onSelectCareer={handleSelectCareerAndGoRoadmap}
      />
    );
  }

  // Multi-step Career Assessment Wizard
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="blue">
            <Compass className="h-3 w-3" />
            Module 01 • Career Discovery Assessment
          </Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Find Your Best-Fit Technology Career
          </h2>
        </div>
        {state.assessmentCompleted && (
          <button
            type="button"
            onClick={() => setViewMode('results')}
            className="rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
          >
            Back to Matches
          </button>
        )}
      </div>

      <Card>
        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
          >
            {error}
          </div>
        )}

        <Stepper
          step={step}
          onStepChange={(next) => {
            setError('');
            setStep(next);
          }}
          onFinalStepCompleted={handleFinishAssessment}
          linear
          frame={false}
          theme="dark"
          accentColor="#3b82f6"
          width="100%"
          backButtonText="Back"
          nextButtonText="Continue"
          completeButtonText="Generate Career Matches & Roadmap"
          nextButtonProps={{ onClick: validateStepForContinue }}
          backButtonProps={{ onClick: () => setError('') }}
        >
          {/* Step 1: Academic Profile */}
          <Step title="Academics">
            <div className="space-y-4 py-2">
              <h3 className="text-lg font-semibold text-white">1. Academic Background</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="disc-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Student Name *
                </label>
                <input
                  id="disc-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="disc-edu" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Education Level
                </label>
                <select
                  id="disc-edu"
                  value={draft.educationLevel}
                  onChange={(e) => setDraft({ ...draft, educationLevel: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="disc-degree" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Degree *
                </label>
                <input
                  id="disc-degree"
                  type="text"
                  value={draft.degree}
                  onChange={(e) => setDraft({ ...draft, degree: e.target.value })}
                  placeholder="e.g., B.Tech / B.Sc / BCA"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="disc-branch" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Branch / Specialization *
                </label>
                <input
                  id="disc-branch"
                  type="text"
                  value={draft.branch}
                  onChange={(e) => setDraft({ ...draft, branch: e.target.value })}
                  placeholder="e.g., Computer Science & Engineering"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="disc-sem" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Current Semester / Year
                </label>
                <input
                  id="disc-sem"
                  type="text"
                  value={draft.semesterYear}
                  onChange={(e) => setDraft({ ...draft, semesterYear: e.target.value })}
                  placeholder="e.g., 3rd Year / Semester 5"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Current Experience Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setDraft({ ...draft, experienceLevel: lvl })}
                      className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition ${
                        draft.experienceLevel === lvl
                          ? 'border-blue-500 bg-blue-600/20 text-blue-300'
                          : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:text-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            </div>
          </Step>

          {/* Step 2: Interests & Work Style */}
          <Step title="Interests">
            <div className="space-y-5 py-2">
              <h3 className="text-lg font-semibold text-white">2. Interests & Work Style</h3>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-blue-300">
                Technical Interests * (Pick 1 or more)
              </label>
              <div className="flex flex-wrap gap-2">
                {TECHNICAL_INTEREST_OPTIONS.map((interest) => {
                  const active = draft.technicalInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleItem('technicalInterests', interest)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-blue-500 bg-blue-600/20 text-blue-200'
                          : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-violet-300">
                Non-Technical Interests
              </label>
              <div className="flex flex-wrap gap-2">
                {NON_TECHNICAL_INTEREST_OPTIONS.map((interest) => {
                  const active = draft.nonTechnicalInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleItem('nonTechnicalInterests', interest)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-violet-500 bg-violet-600/20 text-violet-200'
                          : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                Preferred Work Style
              </label>
              <div className="grid gap-2 sm:grid-cols-2">
                {WORK_STYLES.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setDraft({ ...draft, preferredWorkStyle: style })}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                      draft.preferredWorkStyle === style
                        ? 'border-blue-500 bg-blue-600/20 text-blue-200'
                        : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-white'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
            </div>
          </Step>

          {/* Step 3: Existing Skills & Aspirations */}
          <Step title="Skills & Goals">
            <div className="space-y-5 py-2">
              <h3 className="text-lg font-semibold text-white">3. Current Skills & Aspirations</h3>
            <p className="text-xs text-slate-400">
              Select the skills you already know so CareerOS can highlight gaps and skip redundant
              beginner lessons.
            </p>

            {/* Custom skill input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomSkill();
                  }
                }}
                placeholder="Add a custom skill (e.g., TensorFlow, GraphQL, Rust)..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>

            {draft.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                {draft.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => toggleItem('skills', skill)}
                      aria-label={`Remove ${skill}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-4">
              {SKILL_SUGGESTION_GROUPS.map((group) => (
                <div key={group.group}>
                  <div className="mb-1.5 text-xs font-semibold text-slate-400">{group.group}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const active = draft.skills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleItem('skills', skill)}
                          className={`rounded-lg border px-2.5 py-1 text-xs transition ${
                            active
                              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                              : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Career Aspirations
              </label>
              <textarea
                rows={3}
                value={draft.aspirations}
                onChange={(e) => setDraft({ ...draft, aspirations: e.target.value })}
                placeholder="Describe what kind of internship, role, or impact you want over the next 6-12 months..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
            </div>
          </Step>

          {/* Step 4: Review & Generate */}
          <Step title="Review">
            <div className="space-y-5 py-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">4. Review & Preview Career Matches</h3>
              </div>

            <div className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="text-slate-400">Student:</span>{' '}
                <span className="font-semibold text-white">{draft.name}</span>
              </div>
              <div>
                <span className="text-slate-400">Academic:</span>{' '}
                <span className="font-semibold text-white">
                  {draft.degree} • {draft.branch}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Experience:</span>{' '}
                <span className="font-semibold text-white">{draft.experienceLevel}</span>
              </div>
              <div>
                <span className="text-slate-400">Work Style:</span>{' '}
                <span className="font-semibold text-white">{draft.preferredWorkStyle}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-slate-400">Skills ({draft.skills.length}):</span>{' '}
                <span className="text-slate-200">
                  {draft.skills.length > 0 ? draft.skills.join(', ') : 'Starting from scratch'}
                </span>
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
                Top Preview Matches — Pick Your Initial Target (or keep #1)
              </div>
              <div className="space-y-2.5">
                {previewMatches.slice(0, 3).map((m) => {
                  const chosen = (draft.selectedCareerId || previewMatches[0].career.id) === m.career.id;
                  return (
                    <button
                      key={m.career.id}
                      type="button"
                      onClick={() => setDraft({ ...draft, selectedCareerId: m.career.id })}
                      className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                        chosen
                          ? 'border-blue-500 bg-blue-600/15'
                          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                          <Layers className="h-4 w-4 text-blue-400" />
                          {m.career.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">{m.whyMatches}</div>
                      </div>
                      <Badge variant="blue">{m.matchScore}% match</Badge>
                    </button>
                  );
                })}
              </div>
              </div>
            </div>
          </Step>
        </Stepper>
      </Card>
    </div>
  );
};
