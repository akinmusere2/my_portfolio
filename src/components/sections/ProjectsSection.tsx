"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { allProjects, projectCategories } from "@/lib/projects";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { useApp } from "@/components/providers/AppProviders";
import { SplitHeading } from "@/components/motion/RevealText";

export function ProjectsSection() {
  const { setCursor, resetCursor, playUiSound } = useApp();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  // Cursor-following floating preview for List view
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothPx = useSpring(px, { stiffness: 220, damping: 24 });
  const smoothPy = useSpring(py, { stiffness: 220, damping: 24 });

  const filtered =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.categories.includes(activeCategory));

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    px.set(e.clientX);
    py.set(e.clientY);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5A2A]" />
            (03) Selected Work
          </span>
          <span>{String(filtered.length).padStart(2, "0")} Featured Case Studies</span>
        </div>

        {/* Heading + View Toggle */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.4rem,5.2vw,5rem)] leading-[0.96] font-semibold tracking-[-0.045em]"
            lines={[
              "Selected",
              <span key="p" className="text-gradient font-serif font-normal italic pr-2">
                brand systems.
              </span>,
            ]}
          />

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            {/* Grid / Index Switch */}
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
              <button
                onClick={() => {
                  setViewMode("grid");
                  playUiSound("click");
                }}
                aria-label="Grid view"
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === "grid"
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Gallery</span>
              </button>
              <button
                onClick={() => {
                  setViewMode("list");
                  playUiSound("click");
                }}
                aria-label="Editorial index view"
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === "list"
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Animated Category Filters */}
        <div className="mb-12 flex flex-wrap gap-2">
          {projectCategories.map((category) => {
            const active = activeCategory === category;
            const count =
              category === "All"
                ? allProjects.length
                : allProjects.filter((p) => p.categories.includes(category)).length;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  playUiSound("click");
                }}
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "text-[var(--bg)]"
                    : "border border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="bg-accent-gradient absolute inset-0 rounded-full"
                  />
                )}
                <span className={`relative z-10 flex items-center gap-1.5 ${active ? "text-white font-semibold" : ""}`}>
                  {category}
                  <span className="font-mono text-[10px] opacity-75">{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* GALLERY GRID VIEW */}
        {viewMode === "grid" ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => {
                const isWide = activeCategory === "All" && idx % 3 === 0 && idx < 4;
                return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 28, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.65,
                      delay: Math.min(idx * 0.04, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={isWide ? "md:col-span-2" : ""}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      onMouseEnter={() => {
                        setCursor("view", "OPEN CASE");
                        playUiSound("hover");
                      }}
                      onMouseLeave={resetCursor}
                      className="group block"
                    >
                      <div
                        style={{ backgroundColor: project.imageBg || "var(--bg-subtle)" }}
                        className={`relative flex items-center justify-center overflow-hidden rounded-[22px] border border-[var(--border)] ${
                          isWide ? "aspect-[16/9] md:aspect-[19/9]" : "aspect-[16/10]"
                        } ${project.imageFit === "contain" ? "p-10 md:p-14" : project.imageFit === "poster" ? "p-4 md:p-6" : ""}`}
                      >
                        <img
                          src={project.coverImage}
                          alt={`${project.title} — ${project.subtitle}`}
                          loading="lazy"
                          className={`transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] ${
                            project.imageFit === "contain"
                              ? "h-full w-full max-h-[82%] max-w-[76%] object-contain"
                              : project.imageFit === "poster"
                              ? "h-full w-auto max-w-full rounded-xl object-contain shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
                              : "h-full w-full object-cover"
                          }`}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <span className="absolute top-5 left-5 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#FDFCF6] backdrop-blur-md">
                          {project.index} / {project.year}
                        </span>
                        <span className="absolute right-5 bottom-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#FDFCF6] text-black shadow-lg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="mt-5 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                        <div>
                          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--fg)] transition-opacity group-hover:opacity-75 md:text-3xl">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 max-w-xl text-sm text-[var(--fg-muted)]">
                            {project.subtitle}
                          </p>
                        </div>
                        <div className="hidden flex-wrap justify-end gap-1.5 sm:flex">
                          {project.categories.map((cat) => (
                            <span
                              key={cat}
                              className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[10px] text-[var(--fg-muted)]"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* EDITORIAL INDEX LIST WITH CURSOR-FOLLOWING PREVIEW */
          <div onMouseMove={handleListMouseMove} className="relative border-t border-[var(--border)]">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      setCursor("view", "VIEW");
                      playUiSound("hover");
                    }}
                    onMouseLeave={() => {
                      setHoveredProject(null);
                      resetCursor();
                    }}
                    className="group flex flex-col justify-between gap-3 border-b border-[var(--border)] py-7 transition-colors hover:bg-[var(--bg-subtle)]/60 sm:flex-row sm:items-center sm:px-4"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-xs text-[var(--fg-muted)]">
                        {project.index}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-6 pl-10 sm:pl-0">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                        {project.categories.join(" · ")}
                      </span>
                      <span className="font-mono text-xs text-[var(--fg-muted)]">
                        {project.year}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Floating Preview Card */}
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.28 }}
                  style={{
                    x: smoothPx,
                    y: smoothPy,
                    translateX: "-50%",
                    translateY: "-115%",
                  }}
                  className="pointer-events-none fixed top-0 left-0 z-[110] hidden w-72 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl lg:block"
                >
                  <div
                    style={{ backgroundColor: hoveredProject.imageBg || "var(--bg-subtle)" }}
                    className={`flex aspect-[16/10] w-full items-center justify-center overflow-hidden ${
                      hoveredProject.imageFit === "contain" || hoveredProject.imageFit === "poster"
                        ? "p-4"
                        : ""
                    }`}
                  >
                    <img
                      src={hoveredProject.coverImage}
                      alt={hoveredProject.title}
                      className={
                        hoveredProject.imageFit === "contain" || hoveredProject.imageFit === "poster"
                          ? "h-full w-full object-contain"
                          : "h-full w-full object-cover"
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                    <span>{hoveredProject.client}</span>
                    <span>{hoveredProject.year}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
