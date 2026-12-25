import fs from "fs";
import path from "path";
import { getProjectBySlug } from "@/lib/projects";
import type { Project, ProjectGalleryItem } from "@/types/portfolio";

/**
 * Server-only helper: automatically loads all images placed inside
 * public/images/portfolio/<slug>/ in natural numeric order so every
 * case study displays all Behance project slides without editing JSON.
 */
export function getProjectWithDiskGallery(slug: string): Project | undefined {
  const project = getProjectBySlug(slug);
  if (!project) return undefined;

  try {
    const dir = path.join(process.cwd(), "public", "images", "portfolio", slug);
    if (!fs.existsSync(dir)) return project;

    const files = fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

    if (files.length === 0) return project;

    const diskGallery: ProjectGalleryItem[] = files.map((file, idx) => ({
      src: `/images/portfolio/${slug}/${file}`,
      alt: `${project.title} — Slide ${String(idx + 1).padStart(2, "0")}`,
      caption: `${project.title} — Presentation ${String(idx + 1).padStart(2, "0")}`,
      aspect: "wide",
      treatment: "normal",
    }));

    return {
      ...project,
      gallery: diskGallery,
    };
  } catch {
    return project;
  }
}
