import projectsData from "@/data/projects.json";
import siteData from "@/data/site.json";
import type { Project, ProjectCategory, SiteConfig } from "@/types/portfolio";

export const siteConfig = siteData as SiteConfig;

export const allProjects = projectsData as Project[];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Brand Identity",
  "Logo",
  "Social Media",
  "Print",
  "Marketing",
  "Campaigns",
];

export function getAllProjects(): Project[] {
  return allProjects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  if (category === "All") return allProjects;
  return allProjects.filter((project) => project.categories.includes(category));
}

export function getAdjacentProjects(slug: string): {
  prev: Project;
  next: Project;
} {
  const index = allProjects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = allProjects[(safeIndex - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(safeIndex + 1) % allProjects.length];
  return { prev, next };
}
