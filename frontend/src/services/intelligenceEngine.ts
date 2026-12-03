import { CAREER_PATHS } from '../data/careers';
import { LEARNING_RESOURCES } from '../data/learningResources';
import { DEMO_OPPORTUNITIES, DEMO_JOBS } from '../data/opportunitiesAndJobs';
import { PROJECT_TEMPLATES } from '../data/projectTemplates';
import {
  CareerMatchResult,
  CareerOSState,
  CareerPath,
  CareerRoadmap,
  ExperienceLevel,
  JobOpportunity,
  RoadmapPhase,
  RoadmapTask,
  StudentProfile,
} from '../types/career';
import { hasMatchingSkill, normalizeSkill, uniqueStrings } from '../utils/skillMatching';

export function getCareerById(careerId?: string): CareerPath {
  return CAREER_PATHS.find((c) => c.id === careerId) || CAREER_PATHS[0];
}

/**
 * Collects effective skills from the student's profile, completed projects, and completed learning resources.
 */
export function getEffectiveStudentSkills(state: CareerOSState): string[] {
  const fromProfile = state.profile.skills || [];
  const fromCompletedProjects = state.userProjects
    .filter((p) => p.status === 'Completed')
    .flatMap((p) => p.technologies);
  const fromCompletedResources = LEARNING_RESOURCES.filter((r) =>
    state.completedResourceIds.includes(r.id)
  ).flatMap((r) => r.skills);

  return uniqueStrings([...fromProfile, ...fromCompletedProjects, ...fromCompletedResources]);
}

export function calculateSkillGap(skills: string[], careerId: string) {
  const career = getCareerById(careerId);
  const possessedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const req of career.requiredTechnicalSkills) {
    if (hasMatchingSkill(skills, req)) {
      possessedSkills.push(req);
    } else {
      missingSkills.push(req);
    }
  }

  const coverageRatio =
    career.requiredTechnicalSkills.length > 0
      ? possessedSkills.length / career.requiredTechnicalSkills.length
      : 0;

  return {
    career,
    possessedSkills,
    missingSkills,
    coveragePercent: Math.round(coverageRatio * 100),
  };
}

export function evaluateCareerMatches(profile: StudentProfile): CareerMatchResult[] {
  const interestsLower = [
    ...(profile.technicalInterests || []),
    ...(profile.nonTechnicalInterests || []),
  ].map((i) => i.toLowerCase());
  const aspirationsLower = (profile.aspirations || '').toLowerCase();

  return CAREER_PATHS.map((career) => {
    const { possessedSkills, missingSkills, coveragePercent } = calculateSkillGap(
      profile.skills || [],
      career.id
    );

    const matchedInterests = career.interestTags.filter((tag) =>
      interestsLower.some(
        (interest) =>
          interest.includes(tag.toLowerCase()) || tag.toLowerCase().includes(interest)
      )
    );

    const interestScore =
      career.interestTags.length > 0
        ? (matchedInterests.length / career.interestTags.length) * 45
        : 15;

    const workStyleBonus = career.preferredWorkStyles.includes(profile.preferredWorkStyle)
      ? 18
      : 4;

    const skillScore = (coveragePercent / 100) * 30;

    const aspirationHits = [
      career.title.toLowerCase(),
      ...career.interestTags.map((t) => t.toLowerCase()),
    ].some((kw) => aspirationsLower.includes(kw.split(' ')[0]));
    const aspirationBonus = aspirationHits ? 7 : 0;

    const rawScore = Math.round(
      Math.min(98, Math.max(32, interestScore + skillScore + workStyleBonus + aspirationBonus))
    );

    const reasons: string[] = [];
    if (matchedInterests.length > 0) {
      reasons.push(`Aligns with your interest in ${matchedInterests.slice(0, 3).join(', ')}`);
    }
    if (possessedSkills.length > 0) {
      reasons.push(`Leverages your existing ${possessedSkills.slice(0, 3).join(', ')} foundation`);
    }
    if (career.preferredWorkStyles.includes(profile.preferredWorkStyle)) {
      reasons.push(`Fits your "${profile.preferredWorkStyle}" work style`);
    }
    if (reasons.length === 0) {
      reasons.push(`Strong growth trajectory for ${profile.branch || 'tech'} students`);
    }

    return {
      career,
      matchScore: rawScore,
      whyMatches: reasons.join('. ') + '.',
      possessedSkills,
      missingSkills,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export function generatePersonalizedRoadmap(
  profile: StudentProfile,
  careerId: string,
  options?: {
    skillLevel?: ExperienceLevel;
    hoursPerWeek?: number;
    targetPeriodMonths?: number;
  }
): CareerRoadmap {
  const career = getCareerById(careerId);
  const skillLevel = options?.skillLevel || profile.experienceLevel || 'Beginner';
  const hoursPerWeek = Math.max(3, Math.min(40, options?.hoursPerWeek || profile.targetHoursPerWeek || 10));
  const targetPeriodMonths = Math.max(1, Math.min(12, options?.targetPeriodMonths || profile.targetPeriodMonths || 4));
  const totalWeeks = targetPeriodMonths * 4;

  const { possessedSkills, missingSkills } = calculateSkillGap(profile.skills || [], career.id);
  const prioritizedSkills = [...missingSkills, ...possessedSkills];
  const recommendedProjects = PROJECT_TEMPLATES.filter((p) => p.careerIds.includes(career.id));

  const phaseTemplates = [
    {
      title: 'Phase 1: Core Foundations & Tooling',
      summary: `Strengthen the essential building blocks for ${career.title} while calibrating to your ${skillLevel} level.`,
      skillsSlice: prioritizedSkills.slice(0, 3),
      milestoneTitle: 'Foundation Check & Mini-Build Complete',
      project: recommendedProjects.find((p) => p.difficulty === 'Beginner') || recommendedProjects[0],
    },
    {
      title: 'Phase 2: Applied Engineering & Core Stack',
      summary: `Bridge key skill gaps (${missingSkills.slice(0, 2).join(' & ') || career.requiredTechnicalSkills[1]}) with hands-on implementation.`,
      skillsSlice: prioritizedSkills.slice(3, 6),
      milestoneTitle: 'Core Applied Project Shipped to GitHub',
      project: recommendedProjects.find((p) => p.difficulty === 'Intermediate') || recommendedProjects[0],
    },
    {
      title: 'Phase 3: Portfolio Capstone & Production Readiness',
      summary: `Build a standout capstone, test edge cases, and align your resume & interview readiness for ${career.title}.`,
      skillsSlice: prioritizedSkills.slice(6),
      milestoneTitle: 'Portfolio Ready & Internship/Role Applications',
      project: recommendedProjects.find((p) => p.difficulty === 'Advanced') || recommendedProjects[recommendedProjects.length - 1],
    },
  ];

  const weeksPerPhase = Math.max(1, Math.floor(totalWeeks / phaseTemplates.length));
  let currentWeek = 1;

  const phases: RoadmapPhase[] = phaseTemplates.map((tpl, phaseIdx) => {
    const phaseStartWeek = currentWeek;
    const phaseEndWeek =
      phaseIdx === phaseTemplates.length - 1 ? totalWeeks : currentWeek + weeksPerPhase - 1;
    const startMonth = Math.max(1, Math.ceil(phaseStartWeek / 4));
    const endMonth = Math.max(startMonth, Math.ceil(phaseEndWeek / 4));
    const monthRange =
      startMonth === endMonth ? `Month ${startMonth}` : `Months ${startMonth}-${endMonth}`;

    const skills =
      tpl.skillsSlice.length > 0
        ? tpl.skillsSlice
        : career.requiredTechnicalSkills.slice(0, 2);

    const tasks: RoadmapTask[] = [];

    skills.forEach((skill, idx) => {
      const alreadyHas = hasMatchingSkill(profile.skills || [], skill);
      const taskWeek = Math.min(phaseEndWeek, phaseStartWeek + idx);
      tasks.push({
        id: `task-${career.id}-${phaseIdx}-topic-${idx}`,
        title: alreadyHas
          ? `Review & deepen ${skill} (Fast-Track)`
          : `Master ${skill} fundamentals & syntax`,
        type: 'topic',
        skillTag: skill,
        estimatedHours: alreadyHas ? Math.max(2, Math.round(hoursPerWeek * 0.35)) : Math.max(4, Math.round(hoursPerWeek * 0.7)),
        weekNumber: taskWeek,
        completed: alreadyHas && skillLevel !== 'Beginner',
        description: alreadyHas
          ? `You already listed ${skill}. Do a quick targeted refresher and apply it to a real scenario.`
          : `Study core concepts of ${skill} using curated docs/courses in Learn & Upskill.`,
      });

      tasks.push({
        id: `task-${career.id}-${phaseIdx}-ex-${idx}`,
        title: `Hands-on exercise: Build a small ${skill} module`,
        type: 'exercise',
        skillTag: skill,
        estimatedHours: Math.max(3, Math.round(hoursPerWeek * 0.5)),
        weekNumber: Math.min(phaseEndWeek, taskWeek + 1),
        completed: false,
        description: `Write clean, documented code practicing ${skill} and push it to a GitHub practice repo.`,
      });
    });

    if (tpl.project) {
      tasks.push({
        id: `task-${career.id}-${phaseIdx}-proj`,
        title: `Build project: ${tpl.project.title}`,
        type: 'project',
        skillTag: tpl.project.technologies[0] || career.requiredTechnicalSkills[0],
        estimatedHours: Math.max(6, hoursPerWeek),
        weekNumber: Math.max(phaseStartWeek, phaseEndWeek - 1),
        completed: false,
        description: tpl.project.problemStatement,
      });
    }

    tasks.push({
      id: `task-${career.id}-${phaseIdx}-milestone`,
      title: `Milestone: ${tpl.milestoneTitle}`,
      type: 'milestone',
      skillTag: career.title,
      estimatedHours: 2,
      weekNumber: phaseEndWeek,
      completed: false,
      description: `Review completed tasks, update your Professional Identity module, and verify readiness before advancing.`,
    });

    currentWeek = phaseEndWeek + 1;

    return {
      id: `phase-${phaseIdx + 1}`,
      title: tpl.title,
      monthRange,
      summary: tpl.summary,
      skillsToMaster: skills,
      milestoneTitle: tpl.milestoneTitle,
      tasks,
    };
  });

  return {
    careerId: career.id,
    careerTitle: career.title,
    generatedAt: new Date().toISOString(),
    skillLevel,
    hoursPerWeek,
    targetPeriodMonths,
    estimatedTotalWeeks: totalWeeks,
    phases,
    personalGoals: [],
  };
}

export function getRoadmapProgress(roadmap: CareerRoadmap | null) {
  if (!roadmap) {
    return { totalTasks: 0, completedTasks: 0, percent: 0, nextTasks: [] as (RoadmapTask & { phaseTitle: string })[] };
  }
  const allTasks = roadmap.phases.flatMap((phase) =>
    phase.tasks.map((task) => ({ ...task, phaseTitle: phase.title }))
  );
  const completedTasks = allTasks.filter((t) => t.completed).length;
  const percent = allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0;
  const nextTasks = allTasks.filter((t) => !t.completed);
  return { totalTasks: allTasks.length, completedTasks, percent, nextTasks };
}

export function calculateCareerReadiness(state: CareerOSState) {
  const career = getCareerById(state.profile.selectedCareerId);
  const effectiveSkills = getEffectiveStudentSkills(state);
  const skillGap = calculateSkillGap(effectiveSkills, career.id);
  const roadmapStats = getRoadmapProgress(state.roadmap);

  const completedProjects = state.userProjects.filter((p) => p.status === 'Completed').length;
  const inProgressProjects = state.userProjects.filter((p) => p.status === 'In Progress').length;
  const projectScore = Math.min(100, completedProjects * 40 + inProgressProjects * 20);

  const learningScore = Math.min(100, state.completedResourceIds.length * 25 + state.savedResourceIds.length * 5);

  let profileFields = 0;
  if (state.profile.name) profileFields += 1;
  if (state.profile.about) profileFields += 1;
  if (state.profile.githubUrl) profileFields += 1;
  if (state.profile.linkedinUrl) profileFields += 1;
  if (state.profile.certifications.length > 0 || state.profile.achievements.length > 0) profileFields += 1;
  const identityScore = Math.round((profileFields / 5) * 100);

  const assessmentBonus = state.assessmentCompleted ? 100 : 0;

  const overallScore = Math.round(
    assessmentBonus * 0.1 +
      skillGap.coveragePercent * 0.35 +
      roadmapStats.percent * 0.25 +
      projectScore * 0.15 +
      learningScore * 0.08 +
      identityScore * 0.07
  );

  return {
    overallScore: Math.min(100, overallScore),
    skillCoverage: skillGap.coveragePercent,
    possessedSkills: skillGap.possessedSkills,
    missingSkills: skillGap.missingSkills,
    roadmapProgress: roadmapStats.percent,
    projectScore,
    learningScore,
    identityScore,
    effectiveSkills,
  };
}

export interface NextBestMove {
  title: string;
  description: string;
  reason: string;
  ctaLabel: string;
  ctaPath: string;
  badge: string;
}

export function computeNextBestMove(state: CareerOSState): NextBestMove {
  if (!state.assessmentCompleted || !state.profile.selectedCareerId) {
    return {
      title: 'Complete Your Career Discovery Assessment',
      badge: 'Step 1 • Discover',
      description:
        'Tell CareerOS about your degree, interests, and current skills so every module can personalize itself around your goals.',
      reason: 'Your career roadmap, skill gap analysis, and AI Career Agent rely on your baseline profile.',
      ctaLabel: 'Start Career Discovery',
      ctaPath: '/discover',
    };
  }

  const career = getCareerById(state.profile.selectedCareerId);
  const readiness = calculateCareerReadiness(state);

  if (!state.roadmap) {
    return {
      title: `Generate Your Personalized ${career.title} Roadmap`,
      badge: 'Step 2 • Roadmap',
      description: `Turn your ${career.title} goal into a week-by-week and month-by-month learning schedule.`,
      reason: `You have ${readiness.missingSkills.length} key skills to acquire and ${state.profile.targetHoursPerWeek} hrs/week available.`,
      ctaLabel: 'Build My Roadmap',
      ctaPath: '/roadmap',
    };
  }

  const topMissingSkill = readiness.missingSkills[0];
  const matchingResource = topMissingSkill
    ? LEARNING_RESOURCES.find(
        (r) =>
          !state.completedResourceIds.includes(r.id) &&
          r.skills.some((s) => normalizeSkill(s) === normalizeSkill(topMissingSkill))
      )
    : undefined;

  const roadmapStats = getRoadmapProgress(state.roadmap);
  const nextTask = roadmapStats.nextTasks[0];

  // Example-aligned intelligent recommendation when student has Python or basics and missing NumPy / next skill
  if (topMissingSkill && matchingResource) {
    const starterSkill = readiness.possessedSkills[0] || 'your foundational skills';
    const matchingProject = PROJECT_TEMPLATES.find(
      (p) =>
        p.careerIds.includes(career.id) &&
        !state.userProjects.some((up) => up.templateId === p.id && up.status === 'Completed')
    );

    return {
      title: `Learn ${topMissingSkill} & Apply It in a Build`,
      badge: `Priority Skill Gap • ${career.title}`,
      description: `You already know ${starterSkill}. Your next highest-leverage move is completing "${matchingResource.title}" (${matchingResource.cost}, ${matchingResource.duration})${
        matchingProject ? ` and applying it in "${matchingProject.title}".` : '.'
      }`,
      reason: `${topMissingSkill} is a core requirement for ${career.title} and appears directly in your upcoming roadmap & internship matches.`,
      ctaLabel: 'Open Learn & Upskill',
      ctaPath: '/learn',
    };
  }

  if (state.userProjects.filter((p) => p.status === 'Completed').length === 0) {
    return {
      title: 'Ship Your First Portfolio Project',
      badge: 'Portfolio Milestone • Build',
      description:
        state.userProjects.length > 0
          ? `Finish your in-progress project "${state.userProjects[0].title}" and link your GitHub repository.`
          : `Adopt a starter project in Build & Showcase to turn theory into recruiter-visible proof.`,
      reason: 'Completing at least one documented project significantly boosts internship compatibility scores.',
      ctaLabel: 'Go to Build & Showcase',
      ctaPath: '/projects',
    };
  }

  if (nextTask) {
    return {
      title: `Complete Roadmap Task: ${nextTask.title}`,
      badge: `${nextTask.phaseTitle.split(':')[0]} • Week ${nextTask.weekNumber}`,
      description: nextTask.description,
      reason: `You are ${roadmapStats.percent}% through your ${career.title} roadmap. Checking off this task keeps you on pace.`,
      ctaLabel: 'Continue Roadmap',
      ctaPath: '/roadmap',
    };
  }

  if (readiness.identityScore < 80) {
    return {
      title: 'Polish Your Professional Identity & Resume',
      badge: 'Present • Identity',
      description:
        'Add your GitHub/LinkedIn links and generate an AI-assisted summary grounded in your completed projects.',
      reason: 'A complete profile unlocks stronger applications in the Internships & Jobs module.',
      ctaLabel: 'Update Identity',
      ctaPath: '/identity',
    };
  }

  return {
    title: 'Review Matched Internships & Hackathons',
    badge: 'Apply & Participate',
    description: `Your ${career.title} readiness is ${readiness.overallScore}%! Explore sample roles and hackathons that match your skill stack.`,
    reason: 'Put your skills into real-world team challenges and evaluate role fit.',
    ctaLabel: 'Explore Internships & Jobs',
    ctaPath: '/jobs',
  };
}

export function computeJobCompatibility(state: CareerOSState, job: JobOpportunity) {
  const effectiveSkills = getEffectiveStudentSkills(state);
  const matchingSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const req of job.requiredSkills) {
    if (hasMatchingSkill(effectiveSkills, req)) {
      matchingSkills.push(req);
    } else {
      missingSkills.push(req);
    }
  }

  const niceHits = job.niceToHaveSkills.filter((s) => hasMatchingSkill(effectiveSkills, s));
  const reqScore =
    job.requiredSkills.length > 0 ? (matchingSkills.length / job.requiredSkills.length) * 75 : 50;
  const niceBonus =
    job.niceToHaveSkills.length > 0 ? (niceHits.length / job.niceToHaveSkills.length) * 15 : 5;
  const projectBonus =
    state.userProjects.filter((p) => p.status === 'Completed').length > 0 ? 10 : state.userProjects.length > 0 ? 5 : 0;

  const score = Math.min(99, Math.round(reqScore + niceBonus + projectBonus));

  const suggestions: string[] = [];
  if (missingSkills.length > 0) {
    suggestions.push(
      `Learn ${missingSkills.slice(0, 2).join(' and ')} via Learn & Upskill to raise your required-skill alignment.`
    );
  }
  if (state.userProjects.filter((p) => p.status === 'Completed').length === 0) {
    suggestions.push('Mark at least one portfolio project Completed with a GitHub repo link.');
  }
  if (!state.profile.githubUrl || !state.profile.linkedinUrl) {
    suggestions.push('Add your GitHub & LinkedIn URLs in Professional Identity before applying.');
  }
  if (suggestions.length === 0) {
    suggestions.push('Strong fit! Tailor your Professional Identity summary to highlight your matching projects.');
  }

  return {
    score,
    matchingSkills,
    missingSkills,
    niceToHaveMatched: niceHits,
    suggestions,
  };
}

export function buildAgentStudentContext(state: CareerOSState) {
  const career = getCareerById(state.profile.selectedCareerId);
  const readiness = calculateCareerReadiness(state);
  const roadmapStats = getRoadmapProgress(state.roadmap);

  const bookmarkedOpps = DEMO_OPPORTUNITIES.filter((o) =>
    state.bookmarkedOpportunityIds.includes(o.id)
  ).map((o) => o.title);

  const bookmarkedJobs = DEMO_JOBS.filter((j) =>
    state.bookmarkedJobIds.includes(j.id)
  ).map((j) => j.title);

  return {
    name: state.profile.name || 'Student',
    educationLevel: state.profile.educationLevel,
    degree: state.profile.degree,
    branch: state.profile.branch,
    semesterYear: state.profile.semesterYear,
    experienceLevel: state.profile.experienceLevel,
    preferredWorkStyle: state.profile.preferredWorkStyle,
    selectedCareerId: career.id,
    selectedCareerTitle: state.profile.selectedCareerId ? career.title : 'Not selected yet',
    skills: readiness.effectiveSkills,
    possessedSkills: readiness.possessedSkills,
    missingSkills: readiness.missingSkills,
    readinessScore: readiness.overallScore,
    roadmapProgress: roadmapStats.percent,
    hoursPerWeek: state.profile.targetHoursPerWeek,
    nextRoadmapTasks: roadmapStats.nextTasks.slice(0, 5).map((t) => ({
      title: t.title,
      phaseTitle: t.phaseTitle,
      weekNumber: t.weekNumber,
    })),
    completedLearningCount: state.completedResourceIds.length,
    savedLearningCount: state.savedResourceIds.length,
    projects: state.userProjects,
    certifications: state.profile.certifications,
    bookmarkedOpportunities: bookmarkedOpps,
    bookmarkedJobs,
    hasAbout: Boolean(state.profile.about?.trim()),
    hasGithub: Boolean(state.profile.githubUrl?.trim()),
    hasLinkedin: Boolean(state.profile.linkedinUrl?.trim()),
  };
}
