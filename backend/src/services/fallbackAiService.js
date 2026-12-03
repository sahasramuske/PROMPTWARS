/**
 * Rule-based contextual fallback AI assistant.
 * Used when GEMINI_API_KEY is not configured or the Gemini API is unreachable.
 * All responses are strictly grounded in the student's actual saved CareerOS state.
 */

function formatList(items, limit = 5) {
  if (!Array.isArray(items) || items.length === 0) return 'none listed yet';
  return items.slice(0, limit).join(', ');
}

export function generateChatFallback(message, ctx = {}) {
  const query = (message || '').toLowerCase();
  const name = ctx.name || 'Student';
  const career = ctx.selectedCareerTitle || 'your target tech career';
  const possessed = ctx.possessedSkills || ctx.skills || [];
  const missing = ctx.missingSkills || [];
  const readiness = typeof ctx.readinessScore === 'number' ? ctx.readinessScore : 0;
  const roadmapProgress = typeof ctx.roadmapProgress === 'number' ? ctx.roadmapProgress : 0;
  const nextTasks = ctx.nextRoadmapTasks || [];
  const projects = ctx.projects || [];
  const completedLearning = ctx.completedLearningCount || 0;
  const savedOpportunities = ctx.bookmarkedOpportunities || [];
  const hoursPerWeek = ctx.hoursPerWeek || 10;

  // 1. What should I learn next?
  if (
    query.includes('learn next') ||
    query.includes('what next') ||
    query.includes('next skill')
  ) {
    const topMissing = missing.slice(0, 3);
    const nextTask = nextTasks[0];
    if (topMissing.length === 0 && !nextTask) {
      return {
        reply: `Great momentum, ${name}! Based on your profile for **${career}**, you already cover the core listed skills (${formatList(possessed, 6)}). Next, focus on building a portfolio-grade capstone project in **Build & Showcase** and checking role compatibility in **Internships & Jobs**.`,
        suggestedFollowUps: [
          'Suggest a project based on my current knowledge',
          'Am I ready for an internship?',
          'How can I improve my resume?',
        ],
      };
    }

    return {
      reply: [
        `Based on your **${career}** goal and your current skills (${formatList(possessed, 5)}), here is your smartest next learning step:`,
        '',
        topMissing.length > 0
          ? `1. **Priority Skill Gap:** Start with **${topMissing[0]}**${topMissing[1] ? ` (followed by **${topMissing[1]}**)` : ''}.`
          : '1. **Continue Current Track:** Keep advancing through your active roadmap phase.',
        nextTask
          ? `2. **Roadmap Task Waiting:** Complete *"${nextTask.title}"* in your **Roadmap** module.`
          : '2. **Set Your Schedule:** Generate or review your personalized roadmap in **Roadmap**.',
        `3. **Actionable Resource:** Open **Learn & Upskill** and filter for **${topMissing[0] || career}** to bookmark a free hands-on course, then apply it in a mini-project.`,
      ].join('\n'),
      suggestedFollowUps: [
        'What should I focus on this week?',
        'Suggest a project based on my current knowledge',
        'Which skills am I missing?',
      ],
    };
  }

  // 2. Internship / job readiness
  if (
    query.includes('ready') ||
    query.includes('internship') ||
    query.includes('job')
  ) {
    const completedProjects = projects.filter((p) => p.status === 'Completed').length;
    const statusLabel =
      readiness >= 75
        ? 'Strong Candidate — ready to apply actively'
        : readiness >= 50
          ? 'Developing — apply to beginner/learning internships while closing 2-3 gaps'
          : 'Early Stage — focus on foundational skills and 1-2 starter projects first';

    return {
      reply: [
        `**Readiness Assessment for ${career} (${readiness}% overall readiness):**`,
        `- **Status:** ${statusLabel}`,
        `- **Your Strengths:** ${formatList(possessed, 5)}`,
        `- **Projects in Portfolio:** ${projects.length} total (${completedProjects} completed)`,
        `- **Completed Learning Items:** ${completedLearning}`,
        missing.length > 0
          ? `- **Top Missing Skills to Unlock Higher Match:** ${formatList(missing, 4)}`
          : '- **Skill Coverage:** You cover the core baseline skills for this track!',
        '',
        `**Recommended Action:** ${
          completedProjects === 0
            ? 'Complete at least 1 end-to-end project in **Build & Showcase** with a clean GitHub README before sending applications.'
            : 'Open **Internships & Jobs** to inspect your exact skill match breakdown on sample roles and tailor your resume in **Professional Identity**.'
        }`,
      ].join('\n'),
      suggestedFollowUps: [
        'Which skills am I missing?',
        'How can I improve my resume?',
        'Suggest a project based on my current knowledge',
      ],
    };
  }

  // 3. Missing skills / skill gap
  if (query.includes('missing') || query.includes('gap') || query.includes('need to learn')) {
    if (missing.length === 0) {
      return {
        reply: `You currently match all core skills tracked for **${career}** (${formatList(possessed, 6)})! To stand out further, deepen your applied depth by shipping projects in **Build & Showcase** and exploring advanced resources in **Learn & Upskill**.`,
        suggestedFollowUps: [
          'Suggest a project based on my current knowledge',
          'How can I improve my resume?',
        ],
      };
    }

    return {
      reply: [
        `For **${career}**, you already have **${possessed.length}** matching skills (${formatList(possessed, 5)}).`,
        '',
        `**Skills Missing or Needing Improvement (${missing.length}):**`,
        ...missing.slice(0, 6).map((s, idx) => `${idx + 1}. **${s}**`),
        '',
        `Focus on the top 2 skills first inside **Learn & Upskill** and check off their corresponding milestones in your **Roadmap**.`,
      ].join('\n'),
      suggestedFollowUps: [
        'What should I learn next?',
        'What should I focus on this week?',
      ],
    };
  }

  // 4. Suggest a project
  if (query.includes('project') || query.includes('build')) {
    const baseSkills = possessed.length > 0 ? formatList(possessed, 3) : 'your foundational skills';
    const stretchSkill = missing[0] || 'deployment & testing';
    return {
      reply: [
        `Here is a tailored project idea combining what you know (**${baseSkills}**) with your next growth area (**${stretchSkill}**) for **${career}**:`,
        '',
        `- **Project Concept:** End-to-End ${career} Portfolio Capstone using ${baseSkills} + ${stretchSkill}`,
        `- **Why It Fits You:** It reinforces your existing strengths while proving practical mastery of **${stretchSkill}** to recruiters.`,
        `- **Suggested Milestones:**`,
        `  1. Define a clear problem statement and dataset/architecture.`,
        `  2. Build a working MVP core and document setup steps in GitHub.`,
        `  3. Add evaluation metrics or automated tests, plus a live demo or walkthrough screenshots.`,
        '',
        `Visit **Build & Showcase** to adopt one of the curated templates for **${career}** or log your custom build!`,
      ].join('\n'),
      suggestedFollowUps: [
        'How can I improve my resume?',
        'Which opportunities match my career goal?',
      ],
    };
  }

  // 5. Weekly focus
  if (query.includes('week') || query.includes('focus') || query.includes('schedule')) {
    const taskLines =
      nextTasks.length > 0
        ? nextTasks.slice(0, 3).map((t, i) => `${i + 1}. **${t.title}** (${t.phaseTitle})`)
        : ['1. Complete your career assessment in **Discover** and generate a **Roadmap**.'];

    return {
      reply: [
        `**Your Focused Weekly Plan (${hoursPerWeek} hrs/week) — Roadmap Progress: ${roadmapProgress}%**`,
        '',
        ...taskLines,
        '',
        `**Time Split Recommendation:** Spend ~60% on hands-on coding/exercises, ~25% on structured learning in **Learn & Upskill**, and ~15% updating your project notes in **Build & Showcase**.`,
      ].join('\n'),
      suggestedFollowUps: [
        'What should I learn next?',
        'Am I ready for an internship?',
      ],
    };
  }

  // 6. Resume / Professional Identity
  if (query.includes('resume') || query.includes('linkedin') || query.includes('profile') || query.includes('cv')) {
    const tips = [];
    if (!ctx.hasAbout) tips.push('Write a crisp 2-3 sentence summary in **Professional Identity** connecting your degree and target role.');
    if (projects.length < 2) tips.push('Add at least 2 concrete projects with problem statements, tech stacks, and GitHub links.');
    if (!ctx.hasGithub) tips.push('Add your GitHub profile URL so reviewers can verify your code.');
    if (!ctx.hasLinkedin) tips.push('Link your LinkedIn profile and generate an optimized headline in **Professional Identity**.');
    if (tips.length === 0) {
      tips.push('Quantify your project outcomes (e.g., latency, accuracy, or users served) without exaggerating.');
      tips.push('Group your skills cleanly by category (Languages, Frameworks, Tools) so recruiters scan them in 5 seconds.');
    }

    return {
      reply: [
        `**Resume & Profile Audit for ${name} (Target: ${career}):**`,
        ...tips.map((t, i) => `${i + 1}. ${t}`),
        '',
        `Open **Professional Identity** to run the AI Identity Optimizer and export a clean printable resume layout.`,
      ].join('\n'),
      suggestedFollowUps: [
        'Am I ready for an internship?',
        'Suggest a project based on my current knowledge',
      ],
    };
  }

  // 7. Opportunities / Hackathons
  if (query.includes('opportunit') || query.includes('hackathon') || query.includes('competition')) {
    return {
      reply: [
        `**Opportunity Strategy for ${career}:**`,
        savedOpportunities.length > 0
          ? `You currently have **${savedOpportunities.length}** bookmarked opportunity item(s) (${formatList(savedOpportunities, 3)}).`
          : `You haven't bookmarked any opportunities yet.`,
        '',
        `Head to **Opportunities** to filter sample **Hackathons**, **Open-Source Programs**, and **Innovation Challenges** aligned with **${career}**. Participating in even one weekend hackathon gives you a real shipped project for your resume!`,
      ].join('\n'),
      suggestedFollowUps: [
        'Suggest a project based on my current knowledge',
        'What should I focus on this week?',
      ],
    };
  }

  // Default contextual overview
  return {
    reply: [
      `Hi **${name}**! Here is where your **CareerOS** profile stands right now:`,
      `- **Target Career:** ${career}`,
      `- **Overall Readiness:** ${readiness}% | **Roadmap Progress:** ${roadmapProgress}%`,
      `- **Verified Skills:** ${formatList(possessed, 5)}`,
      missing.length > 0 ? `- **Next Skill Gaps:** ${formatList(missing, 3)}` : '- **Core Skills:** All baseline skills covered!',
      `- **Portfolio Projects:** ${projects.length} | **Completed Learning:** ${completedLearning}`,
      '',
      `Ask me *"What should I learn next?"*, *"Am I ready for an internship?"*, or *"What should I focus on this week?"* for a tailored breakdown.`,
    ].join('\n'),
    suggestedFollowUps: [
      'What should I learn next?',
      'What should I focus on this week?',
      'Am I ready for an internship?',
      'How can I improve my resume?',
    ],
  };
}

export function generateIdentitySuggestionsFallback(ctx = {}) {
  const name = ctx.name || 'Student';
  const degree = ctx.degree || 'Undergraduate Student';
  const branch = ctx.branch || 'Computer Science & Technology';
  const semester = ctx.semesterYear || 'Current Student';
  const career = ctx.selectedCareerTitle || 'Software & AI Engineering';
  const skills = Array.isArray(ctx.skills) && ctx.skills.length > 0 ? ctx.skills : ['Problem Solving'];
  const projects = Array.isArray(ctx.projects) ? ctx.projects : [];
  const certs = Array.isArray(ctx.certifications) ? ctx.certifications : [];

  const topSkills = skills.slice(0, 4).join(', ');
  const projectHighlight =
    projects.length > 0
      ? ` Built hands-on projects including ${projects
          .slice(0, 2)
          .map((p) => p.title)
          .join(' and ')}.`
      : ' Actively building practical portfolio projects aligned with industry workflows.';

  const certHighlight =
    certs.length > 0 ? ` Holds ${certs.length} verified credential(s) including ${certs[0].title}.` : '';

  return {
    headlines: [
      `Aspiring ${career} | ${degree} (${branch}) | ${skills.slice(0, 3).join(' • ')}`,
      `${branch} Student (${semester}) | Building in ${career} with ${skills.slice(0, 2).join(' & ')}`,
      `${career} Enthusiast | ${topSkills}`,
    ],
    professionalSummary: `${degree} student in ${branch} (${semester}) focused on ${career}. Experienced with ${topSkills}.${projectHighlight}${certHighlight} Seeking hands-on internships and collaborative engineering opportunities to apply technical fundamentals and ship reliable solutions.`,
    aboutSection: `Hi, I'm ${name}, a ${semester} ${degree} student specializing in ${branch} with a focus on ${career}.\n\nMy core toolkit includes ${skills.join(', ')}.${projectHighlight}\n\nI enjoy turning complex problems into clear, well-structured software and continuously growing through structured roadmaps, practical builds, and hackathons.`,
    skillsPresentation: `Organize your ${skills.length} skill(s) into clear groups on your resume (e.g., Core Languages, Frameworks & Libraries, Tools & Platforms) and lead with skills directly required for ${career}: ${topSkills}.`,
    resumeTips: [
      projects.length > 0
        ? `Feature your "${projects[0].title}" project near the top with 2-3 action-oriented bullets (Problem → Tech Stack → Outcome).`
        : 'Add at least 1-2 completed projects from Build & Showcase before exporting your final resume.',
      'Keep your resume to 1 clean page and ensure every listed skill appears in at least one project or certification.',
      'Include clickable GitHub and LinkedIn URLs in your header so recruiters can inspect your work directly.',
    ],
  };
}
