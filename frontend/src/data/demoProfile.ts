import { CareerOSState, StudentProfile } from '../types/career';
import { generatePersonalizedRoadmap } from '../services/intelligenceEngine';

export const EMPTY_PROFILE: StudentProfile = {
  name: '',
  email: '',
  educationLevel: 'Undergraduate (Bachelor’s)',
  degree: 'B.Tech',
  branch: 'Computer Science & Engineering',
  semesterYear: '3rd Year / Semester 5',
  experienceLevel: 'Beginner',
  preferredWorkStyle: 'Building Products & Systems',
  technicalInterests: [],
  nonTechnicalInterests: [],
  skills: [],
  aspirations: '',
  selectedCareerId: '',
  targetHoursPerWeek: 10,
  targetPeriodMonths: 4,
  about: '',
  customHeadline: '',
  githubUrl: '',
  linkedinUrl: '',
  portfolioUrl: '',
  certifications: [],
  achievements: [],
};

export const DEMO_PROFILE: StudentProfile = {
  name: 'Aarav Sharma',
  email: 'aarav.sharma@demo-student.edu',
  educationLevel: 'Undergraduate (Bachelor’s)',
  degree: 'B.Tech',
  branch: 'Computer Science & Engineering (AI & Data)',
  semesterYear: '3rd Year / Semester 6',
  experienceLevel: 'Intermediate',
  preferredWorkStyle: 'Building Products & Systems',
  technicalInterests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Backend Systems',
  ],
  nonTechnicalInterests: ['Hackathons & Competitions', 'Research & Technical Writing'],
  skills: ['Python', 'Git', 'SQL', 'Machine Learning', 'REST APIs'],
  aspirations:
    'Land an Applied AI / ML internship by building real LLM & data systems, contributing to hackathons, and mastering PyTorch and FastAPI.',
  selectedCareerId: 'ai-engineer',
  targetHoursPerWeek: 12,
  targetPeriodMonths: 4,
  about:
    'Computer Science undergraduate passionate about building practical AI tools and backend systems. Focused on transforming foundational Python and ML knowledge into production-ready RAG and intelligent agent projects.',
  customHeadline: 'B.Tech CSE Student | Aspiring AI Engineer | Python, ML & APIs',
  githubUrl: 'https://github.com/demo-aarav-sharma',
  linkedinUrl: 'https://linkedin.com/in/demo-aarav-sharma',
  portfolioUrl: 'https://aarav-demo-portfolio.example.com',
  certifications: [
    {
      id: 'cert-demo-1',
      title: 'Machine Learning Crash Course (Sample Entry)',
      issuer: 'Google Developers',
      year: '2026',
      credentialUrl: 'https://developers.google.com/machine-learning/crash-course',
    },
  ],
  achievements: [
    {
      id: 'ach-demo-1',
      title: 'Campus Coding Sprint Finalist (Sample Entry)',
      description: 'Built a prototype Python study-note indexer in a 24-hour student event.',
      year: '2026',
    },
  ],
};

export function createEmptyState(): CareerOSState {
  return {
    profile: { ...EMPTY_PROFILE },
    assessmentCompleted: false,
    roadmap: null,
    savedResourceIds: [],
    completedResourceIds: [],
    userProjects: [],
    bookmarkedOpportunityIds: [],
    bookmarkedJobIds: [],
    chatMessages: [],
    isDemoProfileLoaded: false,
    studyStreakDays: 0,
    studyHoursLogged: 0,
  };
}

export function createDemoState(): CareerOSState {
  const roadmap = generatePersonalizedRoadmap(DEMO_PROFILE, 'ai-engineer', {
    skillLevel: DEMO_PROFILE.experienceLevel,
    hoursPerWeek: DEMO_PROFILE.targetHoursPerWeek,
    targetPeriodMonths: DEMO_PROFILE.targetPeriodMonths,
  });

  // Mark the first couple of tasks as completed to showcase live progress and "Your Next Best Move"
  if (roadmap.phases[0] && roadmap.phases[0].tasks.length >= 2) {
    roadmap.phases[0].tasks[0].completed = true;
    roadmap.phases[0].tasks[1].completed = true;
  }

  return {
    profile: { ...DEMO_PROFILE },
    assessmentCompleted: true,
    assessmentCompletedAt: new Date().toISOString(),
    roadmap,
    savedResourceIds: ['res-python-docs', 'res-google-ai-gemini', 'res-fastapi-docs'],
    completedResourceIds: ['res-python-docs'],
    userProjects: [
      {
        id: 'proj-user-demo-1',
        title: 'Smart Lecture Note Summarizer (Demo Project)',
        description:
          'A Python CLI and REST service that extracts key takeaways and quiz prompts from markdown lecture notes.',
        problemStatement:
          'Long lecture transcripts take hours to revise before semester exams.',
        technologies: ['Python', 'REST APIs', 'Git'],
        difficulty: 'Beginner',
        githubUrl: 'https://github.com/demo-aarav-sharma/lecture-summarizer',
        demoUrl: '',
        status: 'Completed',
        milestones: [
          { id: 'm1', title: 'Parse markdown and text lecture notes', completed: true },
          { id: 'm2', title: 'Generate structured bullet summaries', completed: true },
          { id: 'm3', title: 'Document setup and sample outputs in README', completed: true },
        ],
        createdAt: new Date().toISOString(),
      },
      {
        id: 'proj-user-demo-2',
        title: 'Course Notes RAG Q&A Assistant',
        description:
          'Building a citation-backed Q&A assistant using embeddings, FastAPI, and a React frontend.',
        problemStatement:
          'Students need instant answers grounded directly in their own syllabus PDFs.',
        technologies: ['Python', 'FastAPI', 'LLMs & Prompt Engineering', 'RAG & Vector Databases'],
        difficulty: 'Intermediate',
        githubUrl: 'https://github.com/demo-aarav-sharma/course-rag-assistant',
        demoUrl: '',
        status: 'In Progress',
        milestones: [
          { id: 'm4', title: 'Build text/PDF chunker and local embedding index', completed: true },
          { id: 'm5', title: 'Implement FastAPI retrieval + Gemini prompt endpoint', completed: false },
          { id: 'm6', title: 'Create React chat UI displaying cited source excerpts', completed: false },
        ],
        createdAt: new Date().toISOString(),
        templateId: 'proj-rag-study-copilot',
      },
    ],
    bookmarkedOpportunityIds: ['opp-demo-genai-hack', 'opp-demo-oss-gsoc'],
    bookmarkedJobIds: ['job-demo-ai-intern'],
    chatMessages: [],
    isDemoProfileLoaded: true,
    studyStreakDays: 5,
    studyHoursLogged: 14,
    lastStudyDate: new Date().toISOString().slice(0, 10),
  };
}
