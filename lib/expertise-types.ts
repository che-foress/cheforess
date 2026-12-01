export type ExpertiseSectionId =
  | "core_expertise"
  | "technical_arsenal"
  | "engineering_approach"
  | "currently_exploring";

export type CapabilityStatus = "implemented" | "learning";

export type CategoryMaturity = "production" | "applied" | "learning";

export type ExploringStage = "exploring" | "prototyping" | "deepening";

export type WorkflowKind = "workflow" | "tool" | "ai_boundary";

export interface ExpertiseSectionMeta {
  id: ExpertiseSectionId;
  title: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  order: number;
  published: boolean;
}

export interface ExpertiseCapability {
  id: string;
  title: string;
  description: string;
  status: CapabilityStatus;
  deliverables: string[];
  published: boolean;
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: string;
  maturity: CategoryMaturity;
  order: number;
  published: boolean;
  capabilities: ExpertiseCapability[];
}

export interface TechCategoryItem {
  id: string;
  name: string;
  description: string;
  order: number;
  published: boolean;
}

export interface TechnologyItem {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  logoType: "builtin" | "uploaded";
  logoKey?: string;
  logoUrl?: string;
  glowColor?: string;
  status: CapabilityStatus;
  order: number;
  published: boolean;
}

export interface WorkflowOrToolItem {
  id: string;
  kind: WorkflowKind;
  stepNumber: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  status: CapabilityStatus;
  order: number;
  published: boolean;
}

export interface ExploringTopic {
  id: string;
  title: string;
  focusArea: string;
  stage: ExploringStage;
  description: string;
  whyItMatters: string;
  order: number;
  published: boolean;
}

export interface ExpertiseData {
  updatedAt: string;
  sections: ExpertiseSectionMeta[];
  expertiseCategories: ExpertiseCategory[];
  techCategories: TechCategoryItem[];
  technologies: TechnologyItem[];
  workflowsAndTools: WorkflowOrToolItem[];
  exploringTopics: ExploringTopic[];
}
