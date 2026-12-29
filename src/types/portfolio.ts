export type ProjectCategory =
  | "All"
  | "Brand Identity"
  | "Logo"
  | "Social Media"
  | "Print"
  | "Marketing"
  | "Campaigns";

export interface ProjectColor {
  name: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export interface ProjectTypography {
  display: {
    name: string;
    classification: string;
    weights: string;
    sample: string;
  };
  body: {
    name: string;
    classification: string;
    weights: string;
    sample: string;
  };
  rationale: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  aspect?: "wide" | "square" | "portrait" | "tall";
  treatment?: "normal" | "monochrome" | "crop-left" | "crop-right" | "crop-detail";
  groupId?: string;
}

export interface ProjectGalleryGroup {
  id: string;
  title: string;
  sector: string;
  accent: string;
  start: number; // 1-indexed inclusive
  end: number;   // 1-indexed inclusive
  colors?: ProjectColor[];
}

export interface ProjectProcessStep {
  phase: string;
  title: string;
  detail: string;
}

export interface ProjectResultMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, "All">[];
  year: string;
  client: string;
  location: string;
  role: string;
  duration: string;
  behanceUrl: string;
  coverImage: string;
  heroImage: string;
  logoImage?: string;
  imageBg?: string;
  imageFit?: "cover" | "contain" | "poster";
  accentTone: string;
  featured: boolean;
  hasBeforeAfter?: boolean;
  beforeAfter?: {
    beforeTitle: string;
    beforeCaption: string;
    afterTitle: string;
    afterCaption: string;
    image: string;
  };
  overview: string;
  challenge: string;
  solution: string;
  designProcess: ProjectProcessStep[];
  colors: ProjectColor[];
  typography: ProjectTypography;
  applications: string[];
  mockups: string[];
  gallery: ProjectGalleryItem[];
  galleryGroups?: ProjectGalleryGroup[];
  results: {
    summary: string;
    metrics: ProjectResultMetric[];
  };
  software: string[];
  services: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectSlug?: string;
}

export interface SkillItem {
  name: string;
  level: number;
  note: string;
}

export interface SoftwareItem {
  name: string;
  category: string;
  level: number;
  shortCode: string;
  logo?: string;
  note: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "Experience" | "Education";
  summary: string;
  highlights: string[];
}

export interface DesignQuote {
  text: string;
  author: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  monogram: string;
  title: string;
  roles: string[];
  location: string;
  timezone: string;
  availability: string;
  experienceYears: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  behanceUrl: string;
  linkedinUrl: string;
  siteUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutIntro: string;
  aboutStory: string[];
  designPhilosophy: string;
  careerGoal: string;
  stats: StatItem[];
  services: ServiceItem[];
  process: ProcessStepItem[];
  skills: SkillItem[];
  software: SoftwareItem[];
  clients: { name: string; sector: string; logo?: string; logoBg?: string }[];
  testimonials: TestimonialItem[];
  experience: ExperienceItem[];
  quotes: DesignQuote[];
}
