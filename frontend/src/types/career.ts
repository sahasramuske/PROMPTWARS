export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type WorkStyle =
  | 'Research & Experimentation'
  | 'Building Products & Systems'
  | 'Visual Design & User Empathy'
  | 'Security & Infrastructure'
  | 'Strategy & Cross-Functional Leadership';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  educationLevel: string;
  degree: string;
  branch: string;
  semesterYear: string;
  experienceLevel: ExperienceLevel;
  preferredWorkStyle: WorkStyle;
  technicalInterests: string[];
  nonTechnicalInterests: string[];
  skills: string[];
  aspirations: string;
  selectedCareerId: string;
  targetHoursPerWeek: number;
  targetPeriodMonths: number;
  about: string;
  customHeadline: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  certifications: Certification[];
  achievements: Achievement[];
}

export interface CareerPath {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  requiredTechnicalSkills: string[];
  requiredSoftSkills: string[];
  responsibilities: string[];
  interestTags: string[];
  preferredWorkStyles: WorkStyle[];
  averageRampWeeks: number;
  accentColor: string;
}

export interface CareerMatchResult {
  career: CareerPath;
  matchScore: number;
  whyMatches: string;
  possessedSkills: string[];
  missingSkills: string[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  type: 'topic' | 'exercise' | 'project' | 'milestone';
  skillTag: string;
  estimatedHours: number;
  weekNumber: number;
  completed: boolean;
  description: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  monthRange: string;
  summary: string;
  skillsToMaster: string[];
  milestoneTitle: string;
  tasks: RoadmapTask[];
}

export interface PersonalGoal {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface CareerRoadmap {
  careerId: string;
  careerTitle: string;
  generatedAt: string;
  skillLevel: ExperienceLevel;
  hoursPerWeek: number;
  targetPeriodMonths: number;
  estimatedTotalWeeks: number;
  phases: RoadmapPhase[];
  personalGoals: PersonalGoal[];
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  type: 'Course' | 'Documentation' | 'Video' | 'Interactive';
  level: ExperienceLevel;
  cost: 'Free' | 'Paid / Free Audit';
  duration: string;
  url: string;
  careerIds: string[];
  skills: string[];
  description: string;
}

export interface ProjectTemplate {
  id: string;
  title: string;
  difficulty: ExperienceLevel;
  careerIds: string[];
  problemStatement: string;
  description: string;
  technologies: string[];
  expectedOutcomes: string[];
  milestones: string[];
  starterRepoUrl: string;
}

export type ProjectStatus = 'Planned' | 'In Progress' | 'Completed';

export interface UserProject {
  id: string;
  title: string;
  description: string;
  problemStatement?: string;
  technologies: string[];
  difficulty: ExperienceLevel;
  githubUrl: string;
  demoUrl: string;
  status: ProjectStatus;
  milestones: { id: string; title: string; completed: boolean }[];
  createdAt: string;
  templateId?: string;
}

export type OpportunityCategory =
  | 'Hackathons'
  | 'Coding Competitions'
  | 'Technical Workshops'
  | 'Conferences'
  | 'Student Developer Programs'
  | 'Scholarships'
  | 'Innovation Challenges'
  | 'Open-Source Programs';

export interface OpportunityItem {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  isDemo: boolean;
  eligibility: string;
  deadlineLabel: string;
  mode: 'Online' | 'Hybrid' | 'In-Person';
  description: string;
  careerIds: string[];
  tags: string[];
  referenceUrl: string;
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  type: 'Internship' | 'Entry-Level' | 'Graduate Opportunity';
  isDemo: boolean;
  location: string;
  workMode: 'Remote' | 'Hybrid' | 'On-site';
  eligibility: string;
  description: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
  careerIds: string[];
  referenceUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'gemini' | 'fallback';
  model?: string;
  suggestedFollowUps?: string[];
}

export interface IdentitySuggestions {
  headlines: string[];
  professionalSummary: string;
  aboutSection: string;
  skillsPresentation: string;
  resumeTips: string[];
}

export interface CareerOSState {
  profile: StudentProfile;
  assessmentCompleted: boolean;
  assessmentCompletedAt?: string;
  roadmap: CareerRoadmap | null;
  savedResourceIds: string[];
  completedResourceIds: string[];
  userProjects: UserProject[];
  bookmarkedOpportunityIds: string[];
  bookmarkedJobIds: string[];
  chatMessages: ChatMessage[];
  isDemoProfileLoaded: boolean;
  studyStreakDays: number;
  studyHoursLogged: number;
  lastStudyDate?: string;
}
