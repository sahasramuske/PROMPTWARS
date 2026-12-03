import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateChatFallback,
  generateIdentitySuggestionsFallback,
} from '../src/services/fallbackAiService.js';

const sampleCtx = {
  name: 'Aarav Sharma',
  degree: 'B.Tech',
  branch: 'Computer Science',
  semesterYear: '3rd Year',
  selectedCareerTitle: 'Artificial Intelligence Engineer',
  skills: ['Python', 'Git', 'SQL'],
  possessedSkills: ['Python', 'Git'],
  missingSkills: ['PyTorch', 'FastAPI', 'LLMs & Prompt Engineering'],
  readinessScore: 55,
  roadmapProgress: 30,
  hoursPerWeek: 12,
  nextRoadmapTasks: [
    { title: 'Master PyTorch fundamentals', phaseTitle: 'Phase 2', weekNumber: 3 },
  ],
  projects: [
    { title: 'Lecture Summarizer', status: 'Completed', difficulty: 'Beginner', technologies: ['Python'] },
  ],
  completedLearningCount: 2,
  bookmarkedOpportunities: ['Campus AI & Agents Buildathon (Sample Event)'],
  hasAbout: true,
  hasGithub: true,
  hasLinkedin: false,
};

test('fallback chat answers all core career questions contextually', () => {
  const prompts = [
    'What should I learn next?',
    'Am I ready for an AI internship?',
    'Which skills am I missing?',
    'Suggest a project based on my current knowledge',
    'What should I focus on this week?',
    'How can I improve my resume?',
    'Which opportunities match my career goal?',
  ];

  for (const prompt of prompts) {
    const result = generateChatFallback(prompt, sampleCtx);
    assert.ok(result.reply.length > 40, `Expected non-empty reply for "${prompt}"`);
    assert.ok(Array.isArray(result.suggestedFollowUps), 'Expected follow-ups array');
  }
});

test('fallback identity generator grounds output in actual skills and projects', () => {
  const suggestions = generateIdentitySuggestionsFallback(sampleCtx);
  assert.equal(suggestions.headlines.length, 3);
  assert.ok(suggestions.professionalSummary.includes('Python'));
  assert.ok(suggestions.professionalSummary.includes('Lecture Summarizer'));
  assert.ok(suggestions.resumeTips.length >= 2);
});
