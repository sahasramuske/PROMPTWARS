import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createDemoState, createEmptyState } from '../data/demoProfile';
import {
  buildAgentStudentContext,
  calculateCareerReadiness,
  computeNextBestMove,
  evaluateCareerMatches,
  generatePersonalizedRoadmap,
  getCareerById,
  getRoadmapProgress,
} from '../services/intelligenceEngine';
import { storageService } from '../services/storageService';
import {
  CareerOSState,
  ChatMessage,
  ExperienceLevel,
  ProjectStatus,
  StudentProfile,
  UserProject,
} from '../types/career';

interface StudentContextValue {
  state: CareerOSState;
  selectedCareer: ReturnType<typeof getCareerById>;
  careerMatches: ReturnType<typeof evaluateCareerMatches>;
  readiness: ReturnType<typeof calculateCareerReadiness>;
  roadmapProgress: ReturnType<typeof getRoadmapProgress>;
  nextBestMove: ReturnType<typeof computeNextBestMove>;
  agentContext: ReturnType<typeof buildAgentStudentContext>;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  completeAssessment: (profileUpdates: Partial<StudentProfile>, selectedCareerId: string) => void;
  selectTargetCareer: (careerId: string) => void;
  regenerateRoadmap: (options?: {
    careerId?: string;
    skillLevel?: ExperienceLevel;
    hoursPerWeek?: number;
    targetPeriodMonths?: number;
  }) => void;
  toggleRoadmapTask: (phaseId: string, taskId: string) => void;
  addPersonalGoal: (text: string) => void;
  togglePersonalGoal: (goalId: string) => void;
  deletePersonalGoal: (goalId: string) => void;
  toggleSavedResource: (resourceId: string) => void;
  toggleCompletedResource: (resourceId: string) => void;
  addProject: (project: Omit<UserProject, 'id' | 'createdAt'>) => void;
  updateProjectStatus: (projectId: string, status: ProjectStatus) => void;
  toggleProjectMilestone: (projectId: string, milestoneId: string) => void;
  deleteProject: (projectId: string) => void;
  toggleBookmarkOpportunity: (opportunityId: string) => void;
  toggleBookmarkJob: (jobId: string) => void;
  appendChatMessages: (messages: ChatMessage[]) => void;
  clearChatHistory: () => void;
  logStudySession: (hours?: number) => void;
  loadDemoProfile: () => void;
  resetAllData: () => void;
}

const StudentContext = createContext<StudentContextValue | null>(null);

export const StudentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CareerOSState>(() => storageService.loadState());

  useEffect(() => {
    storageService.saveState(state);
  }, [state]);

  const updateProfile = (patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const completeAssessment = (profileUpdates: Partial<StudentProfile>, selectedCareerId: string) => {
    setState((prev) => {
      const mergedProfile: StudentProfile = {
        ...prev.profile,
        ...profileUpdates,
        selectedCareerId,
      };
      const roadmap = generatePersonalizedRoadmap(mergedProfile, selectedCareerId, {
        skillLevel: mergedProfile.experienceLevel,
        hoursPerWeek: mergedProfile.targetHoursPerWeek,
        targetPeriodMonths: mergedProfile.targetPeriodMonths,
      });
      return {
        ...prev,
        profile: mergedProfile,
        assessmentCompleted: true,
        assessmentCompletedAt: new Date().toISOString(),
        roadmap,
        isDemoProfileLoaded: false,
      };
    });
  };

  const selectTargetCareer = (careerId: string) => {
    setState((prev) => {
      const updatedProfile = { ...prev.profile, selectedCareerId: careerId };
      const roadmap = generatePersonalizedRoadmap(updatedProfile, careerId, {
        skillLevel: updatedProfile.experienceLevel,
        hoursPerWeek: updatedProfile.targetHoursPerWeek,
        targetPeriodMonths: updatedProfile.targetPeriodMonths,
      });
      return {
        ...prev,
        profile: updatedProfile,
        roadmap,
      };
    });
  };

  const regenerateRoadmap = (options?: {
    careerId?: string;
    skillLevel?: ExperienceLevel;
    hoursPerWeek?: number;
    targetPeriodMonths?: number;
  }) => {
    setState((prev) => {
      const targetCareerId = options?.careerId || prev.profile.selectedCareerId || 'ai-engineer';
      const updatedProfile: StudentProfile = {
        ...prev.profile,
        selectedCareerId: targetCareerId,
        experienceLevel: options?.skillLevel || prev.profile.experienceLevel,
        targetHoursPerWeek: options?.hoursPerWeek || prev.profile.targetHoursPerWeek,
        targetPeriodMonths: options?.targetPeriodMonths || prev.profile.targetPeriodMonths,
      };
      const existingGoals = prev.roadmap?.personalGoals || [];
      const freshRoadmap = generatePersonalizedRoadmap(updatedProfile, targetCareerId, {
        skillLevel: updatedProfile.experienceLevel,
        hoursPerWeek: updatedProfile.targetHoursPerWeek,
        targetPeriodMonths: updatedProfile.targetPeriodMonths,
      });
      freshRoadmap.personalGoals = existingGoals;

      return {
        ...prev,
        profile: updatedProfile,
        roadmap: freshRoadmap,
      };
    });
  };

  const toggleRoadmapTask = (phaseId: string, taskId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          phases: prev.roadmap.phases.map((phase) =>
            phase.id !== phaseId
              ? phase
              : {
                  ...phase,
                  tasks: phase.tasks.map((task) =>
                    task.id !== taskId ? task : { ...task, completed: !task.completed }
                  ),
                }
          ),
        },
      };
    });
  };

  const addPersonalGoal = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          personalGoals: [
            ...prev.roadmap.personalGoals,
            {
              id: `goal-${Date.now()}`,
              text: trimmed,
              completed: false,
              createdAt: new Date().toISOString(),
            },
          ],
        },
      };
    });
  };

  const togglePersonalGoal = (goalId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          personalGoals: prev.roadmap.personalGoals.map((g) =>
            g.id === goalId ? { ...g, completed: !g.completed } : g
          ),
        },
      };
    });
  };

  const deletePersonalGoal = (goalId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      return {
        ...prev,
        roadmap: {
          ...prev.roadmap,
          personalGoals: prev.roadmap.personalGoals.filter((g) => g.id !== goalId),
        },
      };
    });
  };

  const toggleSavedResource = (resourceId: string) => {
    setState((prev) => {
      const exists = prev.savedResourceIds.includes(resourceId);
      return {
        ...prev,
        savedResourceIds: exists
          ? prev.savedResourceIds.filter((id) => id !== resourceId)
          : [...prev.savedResourceIds, resourceId],
      };
    });
  };

  const toggleCompletedResource = (resourceId: string) => {
    setState((prev) => {
      const exists = prev.completedResourceIds.includes(resourceId);
      const nextCompleted = exists
        ? prev.completedResourceIds.filter((id) => id !== resourceId)
        : [...prev.completedResourceIds, resourceId];
      return {
        ...prev,
        completedResourceIds: nextCompleted,
        savedResourceIds:
          !exists && !prev.savedResourceIds.includes(resourceId)
            ? [...prev.savedResourceIds, resourceId]
            : prev.savedResourceIds,
      };
    });
  };

  const addProject = (project: Omit<UserProject, 'id' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      userProjects: [
        {
          ...project,
          id: `proj-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...prev.userProjects,
      ],
    }));
  };

  const updateProjectStatus = (projectId: string, status: ProjectStatus) => {
    setState((prev) => ({
      ...prev,
      userProjects: prev.userProjects.map((p) =>
        p.id === projectId ? { ...p, status } : p
      ),
    }));
  };

  const toggleProjectMilestone = (projectId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      userProjects: prev.userProjects.map((p) =>
        p.id !== projectId
          ? p
          : {
              ...p,
              milestones: p.milestones.map((m) =>
                m.id === milestoneId ? { ...m, completed: !m.completed } : m
              ),
            }
      ),
    }));
  };

  const deleteProject = (projectId: string) => {
    setState((prev) => ({
      ...prev,
      userProjects: prev.userProjects.filter((p) => p.id !== projectId),
    }));
  };

  const toggleBookmarkOpportunity = (opportunityId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedOpportunityIds.includes(opportunityId);
      return {
        ...prev,
        bookmarkedOpportunityIds: exists
          ? prev.bookmarkedOpportunityIds.filter((id) => id !== opportunityId)
          : [...prev.bookmarkedOpportunityIds, opportunityId],
      };
    });
  };

  const toggleBookmarkJob = (jobId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedJobIds.includes(jobId);
      return {
        ...prev,
        bookmarkedJobIds: exists
          ? prev.bookmarkedJobIds.filter((id) => id !== jobId)
          : [...prev.bookmarkedJobIds, jobId],
      };
    });
  };

  const appendChatMessages = (messages: ChatMessage[]) => {
    setState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages, ...messages],
    }));
  };

  const clearChatHistory = () => {
    setState((prev) => ({ ...prev, chatMessages: [] }));
  };

  const logStudySession = (hours = 1) => {
    const today = new Date().toISOString().slice(0, 10);
    setState((prev) => {
      const alreadyLoggedToday = prev.lastStudyDate === today;
      return {
        ...prev,
        studyHoursLogged: prev.studyHoursLogged + hours,
        studyStreakDays: alreadyLoggedToday
          ? Math.max(1, prev.studyStreakDays)
          : prev.studyStreakDays + 1,
        lastStudyDate: today,
      };
    });
  };

  const loadDemoProfile = () => {
    setState(createDemoState());
  };

  const resetAllData = () => {
    storageService.clearState();
    setState(createEmptyState());
  };

  const value = useMemo<StudentContextValue>(() => {
    const selectedCareer = getCareerById(state.profile.selectedCareerId);
    const careerMatches = evaluateCareerMatches(state.profile);
    const readiness = calculateCareerReadiness(state);
    const roadmapProgress = getRoadmapProgress(state.roadmap);
    const nextBestMove = computeNextBestMove(state);
    const agentContext = buildAgentStudentContext(state);

    return {
      state,
      selectedCareer,
      careerMatches,
      readiness,
      roadmapProgress,
      nextBestMove,
      agentContext,
      updateProfile,
      completeAssessment,
      selectTargetCareer,
      regenerateRoadmap,
      toggleRoadmapTask,
      addPersonalGoal,
      togglePersonalGoal,
      deletePersonalGoal,
      toggleSavedResource,
      toggleCompletedResource,
      addProject,
      updateProjectStatus,
      toggleProjectMilestone,
      deleteProject,
      toggleBookmarkOpportunity,
      toggleBookmarkJob,
      appendChatMessages,
      clearChatHistory,
      logStudySession,
      loadDemoProfile,
      resetAllData,
    };
  }, [state]);

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
};

export function useStudent(): StudentContextValue {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error('useStudent must be used inside a StudentProvider.');
  }
  return ctx;
}
