export type ProjectStatus = "Completed" | "In Development" | "Prototype";

export type ProjectVideoProvider = "html5" | "youtube" | "vimeo";

export interface ProjectChapter {
  timestamp: string;
  seconds: number;
  title: string;
}

export interface ProjectChallenge {
  challenge: string;
  investigation: string;
  solution: string;
  lesson: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectArchitectureNode {
  layer: string;
  component: string;
  role: string;
}

export interface ProjectArchitectureSpec {
  diagramSummary: string;
  nodes: ProjectArchitectureNode[];
  communication: string;
  apiStructure: string[];
  databaseRelationships: string[];
  authAndSecurity: string;
  externalIntegrations: string[];
}

export interface ProjectResultsAndStatus {
  implemented: string[];
  completedIntegrations: string[];
  deploymentStatus: string;
  futureImprovements: string[];
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  image: string;
  category: string;
  title: string;
  description: string;
  techStack: string[];
  focus: string;
  // Level 2 & Level 3 Metadata
  myRole: string;
  duration?: string;
  status: ProjectStatus;
  liveDemoUrl?: string;
  githubUrl?: string;
  // Level 2 Sidebar Summaries
  architectureSummary: string;
  outcomeSummary: string;
  // Level 3 Full Case Study Sections
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: ProjectFeature[];
  architectureSpec: ProjectArchitectureSpec;
  technicalContributions: string[];
  challenges: ProjectChallenge[];
  resultsAndStatus: ProjectResultsAndStatus;
  // Video Walkthrough & Chapters (optional until real video is recorded)
  videoUrl?: string;
  videoProvider?: ProjectVideoProvider;
  videoDuration?: string;
  videoIntro?: string;
  transcript?: string;
  chapters?: ProjectChapter[];
  relatedSlugs: string[];
}
