import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { allProjects, getAdjacentProjects, getProjectBySlug, siteConfig } from "@/lib/projects";
import { getProjectWithDiskGallery } from "@/lib/gallery.server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCaseStudyClient } from "@/components/projects/ProjectCaseStudyClient";

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — ${siteConfig.name}`,
      description: project.overview,
      images: [{ url: project.coverImage, alt: project.title }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectWithDiskGallery(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.overview,
    creator: {
      "@type": "Person",
      name: siteConfig.name,
    },
    dateCreated: project.year,
    genre: project.categories.join(", "),
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />
      <main>
        <ProjectCaseStudyClient project={project} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  );
}
