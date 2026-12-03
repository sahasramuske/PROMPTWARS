import { createEmptyState } from '../data/demoProfile';
import { CareerOSState } from '../types/career';

const STORAGE_KEY = 'careeros_mvp_state_v1';

/**
 * Isolated persistence layer.
 * Uses localStorage for the MVP, structured cleanly so a REST/DB adapter can replace it later.
 */
export const storageService = {
  loadState(): CareerOSState {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw) as Partial<CareerOSState>;
      const fallback = createEmptyState();
      return {
        ...fallback,
        ...parsed,
        profile: {
          ...fallback.profile,
          ...(parsed.profile || {}),
        },
        savedResourceIds: Array.isArray(parsed.savedResourceIds) ? parsed.savedResourceIds : [],
        completedResourceIds: Array.isArray(parsed.completedResourceIds)
          ? parsed.completedResourceIds
          : [],
        userProjects: Array.isArray(parsed.userProjects) ? parsed.userProjects : [],
        bookmarkedOpportunityIds: Array.isArray(parsed.bookmarkedOpportunityIds)
          ? parsed.bookmarkedOpportunityIds
          : [],
        bookmarkedJobIds: Array.isArray(parsed.bookmarkedJobIds) ? parsed.bookmarkedJobIds : [],
        chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [],
        studyStreakDays: typeof parsed.studyStreakDays === 'number' ? parsed.studyStreakDays : 0,
        studyHoursLogged: typeof parsed.studyHoursLogged === 'number' ? parsed.studyHoursLogged : 0,
      };
    } catch (err) {
      console.warn('[CareerOS] Failed to load state from localStorage:', err);
      return createEmptyState();
    }
  },

  saveState(state: CareerOSState): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('[CareerOS] Failed to save state to localStorage:', err);
    }
  },

  clearState(): void {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn('[CareerOS] Failed to clear localStorage:', err);
    }
  },
};
