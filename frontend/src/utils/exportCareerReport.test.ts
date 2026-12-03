import { describe, expect, it } from 'vitest';
import { createDemoState } from '../data/demoProfile';
import {
  calculateCareerReadiness,
  computeNextBestMove,
  getCareerById,
  getEffectiveStudentSkills,
} from '../services/intelligenceEngine';
import { buildCareerClarityMarkdown } from './exportCareerReport';

describe('exportCareerReport', () => {
  it('builds a structured Markdown report from live CareerOS state', () => {
    const state = createDemoState();
    const career = getCareerById(state.profile.selectedCareerId);
    const readiness = calculateCareerReadiness(state);
    const nextBestMove = computeNextBestMove(state);
    const effectiveSkills = getEffectiveStudentSkills(state);

    const md = buildCareerClarityMarkdown({ state, career, readiness, nextBestMove });

    expect(md).toContain('# CareerOS Clarity Report — Aarav Sharma');
    expect(md).toContain(`**Target Career:** ${career.title}`);
    expect(md).toContain(effectiveSkills[0]);
    expect(md).toContain(nextBestMove.title);
    expect(md).toContain('## 5. Portfolio Projects');
  });
});
