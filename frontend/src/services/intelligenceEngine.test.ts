import { describe, expect, it } from 'vitest';
import { createDemoState } from '../data/demoProfile';
import {
  calculateSkillGap,
  evaluateCareerMatches,
  generatePersonalizedRoadmap,
  getEffectiveStudentSkills,
} from './intelligenceEngine';

describe('CareerOS intelligence engine', () => {
  it('ranks AI/ML roles highest for an AI-focused student profile', () => {
    const demoState = createDemoState();
    const matches = evaluateCareerMatches(demoState.profile);
    expect(matches.length).toBeGreaterThanOrEqual(8);
    expect(matches[0].matchScore).toBeGreaterThanOrEqual(matches[1].matchScore);
    const topIds = matches.slice(0, 3).map((m) => m.career.id);
    expect(topIds).toContain('ai-engineer');
  });

  it('computes accurate skill coverage and missing skills', () => {
    const gap = calculateSkillGap(['Python', 'Git'], 'ai-engineer');
    expect(gap.possessedSkills.length).toBeGreaterThanOrEqual(2);
    expect(gap.missingSkills.length).toBeGreaterThan(0);
    expect(gap.coveragePercent).toBeGreaterThan(0);
    expect(gap.coveragePercent).toBeLessThan(100);
  });

  it('aggregates effective skills from profile, completed projects, and completed courses', () => {
    const demoState = createDemoState();
    const effective = getEffectiveStudentSkills(demoState);
    expect(effective).toContain('Python');
    expect(effective.length).toBeGreaterThanOrEqual(demoState.profile.skills.length);
  });

  it('builds a multi-phase personalized roadmap calibrated to study hours', () => {
    const demoState = createDemoState();
    const roadmap = generatePersonalizedRoadmap(demoState.profile, 'ai-engineer', {
      hoursPerWeek: 12,
      skillLevel: 'Intermediate',
      targetPeriodMonths: 4,
    });
    expect(roadmap.phases.length).toBe(3);
    expect(roadmap.estimatedTotalWeeks).toBe(16);
    expect(roadmap.hoursPerWeek).toBe(12);
    expect(roadmap.phases.every((phase) => phase.tasks.length > 0)).toBe(true);
  });
});
