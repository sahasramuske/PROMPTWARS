import { describe, expect, it } from 'vitest';
import { hasMatchingSkill, normalizeSkill, uniqueStrings } from './skillMatching';

describe('skillMatching utilities', () => {
  it('normalizes common abbreviations and aliases consistently', () => {
    expect(normalizeSkill('Py')).toBe('python');
    expect(normalizeSkill('ML')).toBe('machine learning');
    expect(normalizeSkill('Postgres')).toBe('sql');
    expect(normalizeSkill('GCP')).toBe('cloud platforms (aws/gcp/azure)');
    expect(normalizeSkill('  React.js ')).toBe('react');
  });

  it('matches student skills against required career skills cleanly', () => {
    expect(hasMatchingSkill(['Py', 'PostgreSQL'], 'Python')).toBe(true);
    expect(hasMatchingSkill(['Py', 'PostgreSQL'], 'SQL')).toBe(true);
    expect(hasMatchingSkill(['HTML', 'CSS'], 'Kubernetes')).toBe(false);
  });

  it('deduplicates strings case-insensitively while trimming whitespace', () => {
    expect(uniqueStrings([' Python ', 'python', 'SQL', '', 'sql', 'Git'])).toEqual([
      'Python',
      'SQL',
      'Git',
    ]);
  });
});
