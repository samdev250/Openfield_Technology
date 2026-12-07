export type DivisionSlug =
  | "software-engineering"
  | "artificial-intelligence"
  | "digital-solutions"
  | "it-infrastructure"
  | "research-innovation"
  | "technology-education";

export type BrandAccent = "blue" | "green" | "gold" | "navy";

export interface BusinessDivision {
  id: string;
  number: string;
  slug: DivisionSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  accent: BrandAccent;
  accentHex: string;
  capabilities: string[];
  problemsAddressed: string[];
  relevantIndustries: string[];
  technologiesAndMethods: string[];
  engagementProcess: {
    step: string;
    title: string;
    description: string;
  }[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  summary: string;
  focusAreas: string[];
  relevantDivisions: DivisionSlug[];
  accent: BrandAccent;
}

export interface WorkflowStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface CompanyPillar {
  title: string;
  summary: string;
  accent: BrandAccent;
}

export type ProductStatus =
  | "concept"
  | "in_development"
  | "available"
  | "discontinued";

export type ProjectStatus =
  | "planned"
  | "in_progress"
  | "completed"
  | "archived";

export type InquiryCategory =
  | "general"
  | "project"
  | "consultation"
  | "partnership"
  | "enterprise_solution"
  | "training";
