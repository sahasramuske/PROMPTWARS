import { CareerOSState, CareerPath } from '../types/career';
import { calculateCareerReadiness, NextBestMove } from '../services/intelligenceEngine';

type ReadinessBreakdown = ReturnType<typeof calculateCareerReadiness>;

/**
 * Generates a structured Markdown Career Clarity Report from the student's live CareerOS state.
 */
export function buildCareerClarityMarkdown(params: {
  state: CareerOSState;
  career: CareerPath;
  readiness: ReadinessBreakdown;
  nextBestMove: NextBestMove;
}): string {
  const { state, career, readiness, nextBestMove } = params;
  const studentName = state.profile.name || 'CareerOS Student';

  const lines: string[] = [
    `# CareerOS Clarity Report — ${studentName}`,
    '',
    `> Generated on ${new Date().toISOString().slice(0, 10)} • Tagline: *From Career Confusion to Career Clarity*`,
    '',
    '## 1. Student Profile & Target Direction',
    `- **Degree & Branch:** ${state.profile.degree} in ${state.profile.branch} (${state.profile.semesterYear})`,
    `- **Experience Level:** ${state.profile.experienceLevel}`,
    `- **Preferred Work Style:** ${state.profile.preferredWorkStyle}`,
    `- **Target Career:** ${career.title}`,
    `- **Overall Readiness Score:** ${readiness.overallScore}%`,
    '',
    '## 2. Skill Gap Analysis',
    `- **Skill Coverage:** ${readiness.skillCoverage}%`,
    `- **Verified Skills (${readiness.possessedSkills.length}):** ${readiness.possessedSkills.join(', ') || 'None yet'}`,
    `- **Priority Missing Skills (${readiness.missingSkills.length}):** ${readiness.missingSkills.join(', ') || 'Core technical skills met!'}`,
    '',
    '## 3. Recommended Next Best Move',
    `- **Action:** ${nextBestMove.title}`,
    `- **Details:** ${nextBestMove.description}`,
    `- **Why It Matters:** ${nextBestMove.reason}`,
    '',
    '## 4. Personalized Roadmap Progress',
  ];

  if (state.roadmap) {
    lines.push(
      `- **Plan:** ${state.roadmap.careerTitle} (${state.roadmap.estimatedTotalWeeks} weeks @ ${state.roadmap.hoursPerWeek} hrs/wk)`
    );
    for (const phase of state.roadmap.phases) {
      const done = phase.tasks.filter((t) => t.completed).length;
      lines.push(`- **${phase.title}** (${phase.monthRange}): ${done}/${phase.tasks.length} tasks completed`);
    }
  } else {
    lines.push('- Roadmap not generated yet. Complete Module 01 Discover to generate your roadmap.');
  }

  lines.push('', '## 5. Portfolio Projects');
  if (state.userProjects.length > 0) {
    for (const project of state.userProjects) {
      lines.push(`- **${project.title}** [${project.status}] — ${project.technologies.join(', ')}`);
    }
  } else {
    lines.push('- No projects logged yet. Adopt a template in Module 04 Build & Showcase.');
  }

  return lines.join('\n');
}

/**
 * Triggers a client-side Markdown file download in the browser.
 */
export function downloadTextFile(filename: string, content: string, mimeType = 'text/markdown;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
