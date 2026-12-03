import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Flag,
  Map as MapIcon,
  Plus,
  RefreshCw,
} from 'lucide-react';
import StatusMark from '../components/reactbits/StatusMark';
import SwipeRow from '../components/reactbits/SwipeRow';
import { CAREER_PATHS } from '../data/careers';
import { useStudent } from '../context/StudentContext';
import { ExperienceLevel } from '../types/career';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';

export const RoadmapPage: React.FC = () => {
  const {
    state,
    roadmapProgress,
    regenerateRoadmap,
    toggleRoadmapTask,
    addPersonalGoal,
    togglePersonalGoal,
    deletePersonalGoal,
  } = useStudent();

  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly');
  const [careerId, setCareerId] = useState(state.profile.selectedCareerId || 'ai-engineer');
  const [skillLevel, setSkillLevel] = useState<ExperienceLevel>(state.profile.experienceLevel);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(state.profile.targetHoursPerWeek || 10);
  const [targetMonths, setTargetMonths] = useState<number>(state.profile.targetPeriodMonths || 4);
  const [goalInput, setGoalInput] = useState('');
  const [highlightedPhaseId, setHighlightedPhaseId] = useState<string | null>(null);

  const roadmap = state.roadmap;

  const weeklyGroups = useMemo(() => {
    if (!roadmap) return [];
    const map = new Map<
      number,
      { week: number; tasks: (typeof roadmap.phases[number]['tasks'][number] & { phaseId: string; phaseTitle: string })[] }
    >();
    roadmap.phases.forEach((phase) => {
      phase.tasks.forEach((task) => {
        const current = map.get(task.weekNumber) || { week: task.weekNumber, tasks: [] };
        current.tasks.push({ ...task, phaseId: phase.id, phaseTitle: phase.title });
        map.set(task.weekNumber, current);
      });
    });
    return Array.from(map.values()).sort((a, b) => a.week - b.week);
  }, [roadmap]);

  const handleRegenerate = (e: React.FormEvent) => {
    e.preventDefault();
    regenerateRoadmap({
      careerId,
      skillLevel,
      hoursPerWeek,
      targetPeriodMonths: targetMonths,
    });
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim()) return;
    addPersonalGoal(goalInput);
    setGoalInput('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge variant="violet">Module 02 • Personalized Roadmap</Badge>
          <h2 className="mt-2 text-2xl font-bold text-white">
            Interactive Career Roadmap
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Tailored to your Discover profile ({state.profile.educationLevel},{' '}
            {state.profile.skills.length} saved skills).
          </p>
        </div>

        {roadmap && (
          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setViewMode('monthly')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === 'monthly' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              Monthly Phases
            </button>
            <button
              type="button"
              onClick={() => setViewMode('weekly')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === 'weekly' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Weekly View
            </button>
          </div>
        )}
      </div>

      {/* Generator Controls */}
      <Card>
        <form onSubmit={handleRegenerate} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Selected Career
            </label>
            <select
              value={careerId}
              onChange={(e) => setCareerId(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              {CAREER_PATHS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Skill Level
            </label>
            <select
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value as ExperienceLevel)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Study Hours / Week
            </label>
            <input
              type="number"
              min={3}
              max={40}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value) || 10)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Target Period (Months)
            </label>
            <select
              value={targetMonths}
              onChange={(e) => setTargetMonths(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
            >
              {[2, 3, 4, 6, 9, 12].map((m) => (
                <option key={m} value={m}>
                  {m} Months ({m * 4} Weeks)
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {roadmap ? 'Regenerate Roadmap' : 'Generate Roadmap'}
            </button>
          </div>
        </form>
      </Card>

      {!roadmap ? (
        <EmptyState
          icon={MapIcon}
          title="No Roadmap Generated Yet"
          description="Choose your target career, weekly study hours, and timeline above to generate a personalized weekly & monthly learning plan."
          actionLabel="Generate My Roadmap"
          onAction={() =>
            regenerateRoadmap({
              careerId,
              skillLevel,
              hoursPerWeek,
              targetPeriodMonths: targetMonths,
            })
          }
        />
      ) : (
        <>
          {/* Progress Overview + Milestone Quick Jump */}
          <Card>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-white">{roadmap.careerTitle} Plan</h3>
                  <Badge variant="blue">
                    {roadmap.estimatedTotalWeeks} weeks • {roadmap.hoursPerWeek} hrs/wk
                  </Badge>
                </div>
                <div className="mt-3 max-w-xl">
                  <ProgressBar
                    value={roadmapProgress.percent}
                    label={`${roadmapProgress.completedTasks} of ${roadmapProgress.totalTasks} tasks completed`}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {roadmap.phases.map((p, idx) => {
                  const doneCount = p.tasks.filter((t) => t.completed).length;
                  const allDone = doneCount === p.tasks.length && p.tasks.length > 0;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setViewMode('monthly');
                        setHighlightedPhaseId(p.id);
                        document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        allDone
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-blue-500/40'
                      }`}
                    >
                      <Flag className="h-3 w-3" />
                      Revisit Phase {idx + 1} ({doneCount}/{p.tasks.length})
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Monthly Phases View */}
          {viewMode === 'monthly' && (
            <div className="space-y-5">
              {roadmap.phases.map((phase) => {
                const completedCount = phase.tasks.filter((t) => t.completed).length;
                const phasePercent =
                  phase.tasks.length > 0
                    ? Math.round((completedCount / phase.tasks.length) * 100)
                    : 0;
                const isHighlighted = highlightedPhaseId === phase.id;

                return (
                  <Card
                    key={phase.id}
                    className={isHighlighted ? 'border-blue-500/50 ring-1 ring-blue-500/30' : ''}
                  >
                    <div id={phase.id} className="scroll-mt-20">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <StatusMark
                              status={
                                completedCount === phase.tasks.length && phase.tasks.length > 0
                                  ? 'done'
                                  : completedCount > 0
                                    ? 'running'
                                    : 'pending'
                              }
                              progress={
                                phase.tasks.length > 0 ? completedCount / phase.tasks.length : 0
                              }
                              size={18}
                              color="#60a5fa"
                              doneColor="#34d399"
                            />
                            <Badge variant="violet">{phase.monthRange}</Badge>
                            <span className="text-xs text-slate-400">
                              Milestone: {phase.milestoneTitle}
                            </span>
                          </div>
                          <h3 className="mt-2 text-lg font-bold text-white">{phase.title}</h3>
                          <p className="mt-1 text-sm text-slate-400">{phase.summary}</p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {phase.skillsToMaster.map((skill) => (
                              <Badge key={skill} variant="blue">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="w-full sm:w-44">
                          <ProgressBar value={phasePercent} label="Phase Progress" size="sm" />
                        </div>
                      </div>

                      <div className="mt-5 space-y-2">
                        {phase.tasks.map((task) => (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => toggleRoadmapTask(phase.id, task.id)}
                            className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-left transition ${
                              task.completed
                                ? 'border-emerald-500/30 bg-emerald-500/5'
                                : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              {task.completed ? (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                              ) : (
                                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                              )}
                              <div>
                                <div
                                  className={`text-sm font-medium ${
                                    task.completed ? 'text-slate-400 line-through' : 'text-slate-100'
                                  }`}
                                >
                                  {task.title}
                                </div>
                                <div className="mt-0.5 text-xs text-slate-400">
                                  {task.description}
                                </div>
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              <Badge variant="slate">Wk {task.weekNumber}</Badge>
                              <Badge variant="default">{task.type}</Badge>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Weekly View */}
          {viewMode === 'weekly' && (
            <div className="grid gap-4 md:grid-cols-2">
              {weeklyGroups.map((group) => {
                const done = group.tasks.filter((t) => t.completed).length;
                return (
                  <Card key={group.week}>
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="blue">Week {group.week}</Badge>
                        <span className="text-xs text-slate-400">
                          {done}/{group.tasks.length} done
                        </span>
                      </div>
                      <span className="font-mono text-xs text-slate-500">
                        ~{group.tasks.reduce((acc, t) => acc + t.estimatedHours, 0)} hrs
                      </span>
                    </div>
                    <div className="space-y-2">
                      {group.tasks.map((task) => (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => toggleRoadmapTask(task.phaseId, task.id)}
                          className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                            task.completed
                              ? 'border-emerald-500/30 bg-emerald-500/5'
                              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                          }`}
                        >
                          {task.completed ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                          )}
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-semibold ${
                                task.completed ? 'text-slate-400 line-through' : 'text-slate-100'
                              }`}
                            >
                              {task.title}
                            </div>
                            <div className="mt-0.5 text-[11px] text-slate-400">
                              {task.skillTag} • {task.estimatedHours}h
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Personal Goals */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-white">Personal Study Goals</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Add your own weekly targets alongside your generated roadmap.
                </p>
              </div>
              {roadmap.personalGoals.length > 0 && (
                <span className="text-[11px] text-slate-500">
                  Swipe left on a goal to delete
                </span>
              )}
            </div>
            <form onSubmit={handleAddGoal} className="mt-3 flex gap-2">
              <input
                type="text"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                placeholder="e.g., Solve 5 SQL joins exercises on SQLBolt before Sunday"
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <Plus className="h-3.5 w-3.5" /> Add Goal
              </button>
            </form>

            {roadmap.personalGoals.length > 0 && (
              <div className="mt-4 space-y-2">
                {roadmap.personalGoals.map((goal) => (
                  <SwipeRow
                    key={goal.id}
                    height={52}
                    radius={12}
                    rowColor="#0f172a"
                    drawerColor="#1e293b"
                    actionColor="#e11d48"
                    textColor="#f1f5f9"
                    label={goal.text}
                    actions={[{ id: 'delete', label: 'Delete' }]}
                    onCommit={() => deletePersonalGoal(goal.id)}
                  >
                    <button
                      type="button"
                      onClick={() => togglePersonalGoal(goal.id)}
                      className="flex flex-1 items-center gap-2.5 text-left"
                    >
                      {goal.completed ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <span
                        className={`truncate text-sm ${
                          goal.completed ? 'text-slate-400 line-through' : 'text-slate-100'
                        }`}
                      >
                        {goal.text}
                      </span>
                    </button>
                  </SwipeRow>
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
};
