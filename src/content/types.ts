export type ProjectStatus = 'completed' | 'in-progress' | 'concept' | 'archived';

export interface Project {
  id: string;
  slug: string;
  title: string;
  oneLiner: string;
  category: 'Client Work' | 'Full-Stack Web' | 'Systems & Tools' | 'Team Leadership';
  status: ProjectStatus;
  period: string;
  problem: string;
  context: string;
  role: string;
  technologies: string[];
  keyDecisions: string[];
  resultsAndLearnings: string;
  nextStep?: string;
  liveUrl?: string;
  repoUrl?: string;
  hasDetailPage: boolean;
  featured: boolean;
}

export interface JourneyMilestone {
  id: string;
  era: string;
  yearOrGrade: string;
  title: string;
  summary: string;
  whatHappened: string;
  whatILearned: string;
  sourceVaultChapter?: string;
  turningPoint: boolean;
  tags: string[];
}

export interface BasketballChapter {
  id: string;
  period: string;
  title: string;
  summary: string;
  roleOrPosition: string;
  strengths: string[];
  honestWeaknesses: string[];
  keyTakeaways: string[];
}

export interface SiteConfig {
  name: string;
  fullName: string;
  headline: string;
  subheadline: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  statusText: string;
}
