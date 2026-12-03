// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { createDemoState } from '../data/demoProfile';
import { storageService } from './storageService';

describe('storageService persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns clean empty state when localStorage is empty or corrupted', () => {
    const empty = storageService.loadState();
    expect(empty.assessmentCompleted).toBe(false);
    expect(empty.userProjects).toEqual([]);

    window.localStorage.setItem('careeros_mvp_state_v1', '{invalid-json');
    const recovered = storageService.loadState();
    expect(recovered.assessmentCompleted).toBe(false);
    expect(recovered.profile.skills).toEqual([]);
  });

  it('persists, reloads, and clears CareerOS state reliably', () => {
    const demo = createDemoState();
    storageService.saveState(demo);

    const loaded = storageService.loadState();
    expect(loaded.profile.name).toBe('Aarav Sharma');
    expect(loaded.userProjects.length).toBeGreaterThan(0);

    storageService.clearState();
    const afterClear = storageService.loadState();
    expect(afterClear.profile.name).toBe('');
  });
});
