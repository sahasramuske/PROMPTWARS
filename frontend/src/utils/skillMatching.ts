const SKILL_ALIASES: Record<string, string> = {
  py: 'python',
  'python 3': 'python',
  js: 'javascript',
  ts: 'typescript',
  ml: 'machine learning',
  dl: 'deep learning',
  ai: 'artificial intelligence',
  llm: 'llms & prompt engineering',
  llms: 'llms & prompt engineering',
  'prompt engineering': 'llms & prompt engineering',
  rag: 'rag & vector databases',
  'vector db': 'rag & vector databases',
  dsa: 'data structures & algorithms',
  'data structures': 'data structures & algorithms',
  algorithms: 'data structures & algorithms',
  reactjs: 'react',
  'react.js': 'react',
  nodejs: 'node.js',
  expressjs: 'express',
  tailwind: 'tailwind css',
  tailwindcss: 'tailwind css',
  aws: 'cloud platforms (aws/gcp/azure)',
  gcp: 'cloud platforms (aws/gcp/azure)',
  azure: 'cloud platforms (aws/gcp/azure)',
  cloud: 'cloud platforms (aws/gcp/azure)',
  postgres: 'sql',
  postgresql: 'sql',
  mysql: 'sql',
  rest: 'rest apis',
  'rest api': 'rest apis',
  api: 'rest apis',
  owasp: 'owasp top 10',
  networking: 'networking fundamentals',
  security: 'security fundamentals',
  statistics: 'statistics & probability',
  viz: 'data visualization',
  matplotlib: 'data visualization',
  seaborn: 'data visualization',
  ux: 'ux research',
  ui: 'ui design principles',
  prototyping: 'wireframing & prototyping',
  wireframing: 'wireframing & prototyping',
  wcag: 'accessibility (wcag)',
  accessibility: 'accessibility (wcag)',
  k8s: 'kubernetes',
  mlops: 'mlops basics',
  cicd: 'ci/cd',
};

export function normalizeSkill(skill: string): string {
  const cleaned = skill.trim().toLowerCase();
  return SKILL_ALIASES[cleaned] || cleaned;
}

export function hasMatchingSkill(studentSkills: string[], requiredSkill: string): boolean {
  const reqNorm = normalizeSkill(requiredSkill);
  return studentSkills.some((s) => {
    const sNorm = normalizeSkill(s);
    return (
      sNorm === reqNorm ||
      (sNorm.length >= 3 && reqNorm.includes(sNorm)) ||
      (reqNorm.length >= 3 && sNorm.includes(reqNorm))
    );
  });
}

export function uniqueStrings(items: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(trimmed);
    }
  }
  return result;
}
