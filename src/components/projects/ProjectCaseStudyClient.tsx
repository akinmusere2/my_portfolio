"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { FaBehance } from "react-icons/fa6";
import type { Project, ProjectGalleryItem } from "@/types/portfolio";
import { useApp } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/motion/RevealText";

function getTreatmentClass(treatment?: ProjectGalleryItem["treatment"]) {
  switch (treatment) {
    case "monochrome":
      return "grayscale contrast-115";
    case "crop-left":
      return "object-left scale-125";
    case "crop-right":
      return "object-right scale-125";
    case "crop-detail":
      return "object-center scale-150";
    default:
      return "";
  }
}

function BeforeAfterSlider({
  image,
  beforeTitle,
  beforeCaption,
  afterTitle,
  afterCaption,
}: {
  image: string;
  beforeTitle: string;
  beforeCaption: string;
  afterTitle: string;
  afterCaption: string;
}) {
  const [pos, setPos] = useState(52);
  const { setCursor, resetCursor } = useApp();

  return (
    <div className="space-y-4">
      <div
        onMouseEnter={() => setCursor("drag", "DRAG")}
        onMouseLeave={resetCursor}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] select-none"
      >
        {/* After (Full color polished identity) */}
        <img
          src={image}
          alt={afterTitle}
          className="h-full w-full object-cover"
          draggable={false}
        />

        {/* Before (Simulated early rough concept filter overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={image}
            alt={beforeTitle}
            className="h-full w-full scale-[1.01] object-cover opacity-80 blur-[2px] grayscale contrast-75"
            draggable={false}
          />
          <div className="absolute inset-0 bg-neutral-900/20" />
        </div>

        {/* Labels */}
        <span className="glass-surface pointer-events-none absolute top-4 left-4 rounded-full px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase">
          Before · Draft
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[var(--fg)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--bg)] uppercase">
          After · Final
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white shadow-[0_0_20px_rgba(0,0,0,0.6)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/80 text-white backdrop-blur-md">
            <ChevronLeft className="h-3.5 w-3.5 -mr-1" />
            <ChevronRight className="h-3.5 w-3.5 -ml-1" />
          </div>
        </div>

        {/* Accessible Range Scrubber */}
        <input
          type="range"
          min={5}
          max={95}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after brand concept"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
            Before — {beforeTitle}
          </p>
          <p className="mt-1 text-[var(--fg-muted)]">{beforeCaption}</p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg)]">
            After — {afterTitle}
          </p>
          <p className="mt-1 text-[var(--fg-muted)]">{afterCaption}</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectCaseStudyClient({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Project;
  next: Project;
}) {
  const { notify, setCursor, resetCursor, playUiSound } = useApp();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [proofMode, setProofMode] = useState<"original" | "mono" | "grid">("original");
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const heroWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroWrapRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    notify(`Copied ${hex} to clipboard`);
    playUiSound("success");
    setTimeout(() => setCopiedHex(null), 1800);
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % project.gallery.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, project.gallery.length]);

  const isBrandSocial = project.slug === "brand-social-media-designs";

  const sections = isBrandSocial
    ? [
        { id: "overview", label: "Overview" },
        { id: "palette", label: "Client Color Systems" },
        { id: "gallery", label: "Applications & Gallery" },
        { id: "results", label: "Final Results" },
      ]
    : [
        { id: "overview", label: "Overview" },
        { id: "challenge", label: "Challenge & Solution" },
        { id: "process", label: "Design Process" },
        { id: "palette", label: "Color & Type" },
        { id: "gallery", label: "Applications & Gallery" },
        { id: "results", label: "Final Results" },
      ];

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[var(--bg)] pt-28 pb-16 md:pt-32"
    >
      {/* Top Breadcrumb Bar */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
          <Link
            href="/#projects"
            onMouseEnter={() => setCursor("pointer")}
            onMouseLeave={resetCursor}
            className="editorial-link flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
              Case Study {project.index} / {project.year}
            </span>
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              className="flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
            >
              <FaBehance className="h-3.5 w-3.5" />
              <span>Behance</span>
            </a>
          </div>
        </div>

        {/* Hero Title Block */}
        <header className="mb-12">
          <div className="mb-5 flex flex-wrap gap-2">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-[var(--border)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--fg-muted)]"
              >
                {cat}
              </span>
            ))}
          </div>

          <motion.h1
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.8rem,6.8vw,6.4rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
          >
            {project.title}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="mt-5 max-w-3xl font-serif text-2xl leading-snug italic text-[var(--fg)]/80 md:text-3xl"
          >
            {project.subtitle}
          </motion.p>
        </header>

        {/* Full-bleed / Framed Parallax Hero Image */}
        <div className="mb-14 space-y-3">
          <div
            ref={heroWrapRef}
            onClick={() => {
              setLightboxIdx(0);
              playUiSound("open");
            }}
            onMouseEnter={() => setCursor("view", "EXPAND")}
            onMouseLeave={resetCursor}
            style={{ backgroundColor: project.imageBg || "var(--bg-subtle)" }}
            className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[28px] border border-[var(--border)] ${
              project.imageFit === "contain"
                ? "p-10 md:p-16"
                : project.imageFit === "poster"
                ? "p-5 md:p-10"
                : ""
            }`}
          >
            <motion.img
              src={project.heroImage}
              alt={project.title}
              style={{ scale: heroScale, y: heroY }}
              className={`transition-all duration-500 ${
                proofMode === "mono" ? "grayscale contrast-125" : ""
              } ${
                project.imageFit === "contain"
                  ? "h-full w-full max-h-[84%] max-w-[78%] object-contain"
                  : project.imageFit === "poster"
                  ? "h-full w-auto max-w-full rounded-xl object-contain shadow-[0_28px_70px_-20px_rgba(0,0,0,0.4)]"
                  : "h-full w-full object-cover"
              }`}
            />

            {/* Optional Inspection Grid Overlay */}
            {proofMode === "grid" && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,0,80,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,0,80,0.28) 1px, transparent 1px)",
                  backgroundSize: "64px 64px",
                }}
              />
            )}

            <span className="glass-surface absolute right-5 bottom-5 flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] tracking-[0.16em] uppercase">
              <Maximize2 className="h-3 w-3" />
              <span>Open Gallery</span>
            </span>
          </div>

          {/* Interactive Original / Monochrome / Grid Proof Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
              Original Behance Artwork · Live Proof Mode
            </span>
            <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
              {(["original", "mono", "grid"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setProofMode(mode);
                    playUiSound("click");
                  }}
                  className={`rounded-full px-3.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                    proofMode === mode
                      ? "bg-[var(--fg)] text-[var(--bg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {mode === "original" ? "Color" : mode === "mono" ? "Monochrome" : "Grid"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mb-20 grid grid-cols-2 gap-6 border-t border-b border-[var(--border)] py-8 md:grid-cols-5">
          {[
            { label: "Client", value: project.client },
            { label: "Role", value: project.role },
            { label: "Location", value: project.location },
            { label: "Timeline", value: project.duration },
            { label: "Year", value: project.year },
          ].map((meta) => (
            <div key={meta.label}>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
                {meta.label}
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--fg)]">{meta.value}</p>
            </div>
          ))}
        </div>

        {/* Storytelling Body with Sticky Sidebar */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Sticky Chapter Index */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 space-y-8">
              <div>
                <p className="mb-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
                  Case Study Index
                </p>
                <nav className="flex flex-col gap-2.5">
                  {sections.map((s, i) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="editorial-link flex items-center gap-3 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                    >
                      <span className="font-mono text-[10px] opacity-60">0{i + 1}</span>
                      <span>{s.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
                  Software Used
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.software.map((sw) => (
                    <span
                      key={sw}
                      className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] text-[var(--fg)]"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Case Study Narrative */}
          <div className="space-y-24 lg:col-span-9">
            {/* Overview */}
            <section id="overview" className="scroll-mt-28">
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                  01 / Overview
                </p>
                <p className="mt-5 font-serif text-2xl leading-[1.45] text-[var(--fg)] md:text-[2rem]">
                  {project.overview}
                </p>
              </Reveal>
            </section>

            {/* Challenge & Solution */}
            {!isBrandSocial && (
              <section id="challenge" className="scroll-mt-28 grid grid-cols-1 gap-6 md:grid-cols-2">
                <Reveal>
                  <div className="h-full rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 md:p-8">
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
                      02A / The Challenge
                    </p>
                    <p className="mt-4 text-sm leading-[1.8] text-[var(--fg-muted)] md:text-base">
                      {project.challenge}
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="h-full rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-subtle)]/70 p-7 md:p-8">
                    <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg)]">
                      02B / The Solution
                    </p>
                    <p className="mt-4 text-sm leading-[1.8] text-[var(--fg)]/85 md:text-base">
                      {project.solution}
                    </p>
                  </div>
                </Reveal>
              </section>
            )}

            {/* Optional Before / After Slider */}
            {project.hasBeforeAfter && project.beforeAfter && (
              <Reveal>
                <div className="space-y-4">
                  <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                    Transformation · Drag to Compare
                  </p>
                  <BeforeAfterSlider {...project.beforeAfter} />
                </div>
              </Reveal>
            )}

            {/* Design Process */}
            {!isBrandSocial && (
              <section id="process" className="scroll-mt-28">
                <Reveal>
                  <p className="mb-7 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                    03 / Design Process
                  </p>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {project.designProcess.map((step) => (
                      <div
                        key={step.phase}
                        className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
                      >
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                          {step.phase}
                        </span>
                        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </section>
            )}

            {/* Color Palette & Typography */}
            <section id="palette" className="scroll-mt-28 space-y-12">
              {isBrandSocial && project.galleryGroups ? (
                <Reveal>
                  <p className="mb-8 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                    02 / Client Color Systems (Click any swatch to copy)
                  </p>
                  <div className="space-y-8">
                    {project.galleryGroups.map((group, gIdx) =>
                      group.colors ? (
                        <div
                          key={group.id}
                          className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:p-7"
                        >
                          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span
                                style={{ backgroundColor: group.accent }}
                                className="h-3 w-3 rounded-full"
                              />
                              <div>
                                <h3 className="font-display text-lg font-semibold tracking-tight md:text-xl">
                                  {group.title}
                                </h3>
                                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--fg-muted)]">
                                  Brand 0{gIdx + 1} · {group.sector}
                                </p>
                              </div>
                            </div>
                            <a
                              href={`#client-${group.id}`}
                              onClick={() => setActiveGroup(group.id)}
                              className="editorial-link font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--fg-muted)] hover:text-[var(--fg)]"
                            >
                              View Designs ↓
                            </a>
                          </div>

                          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {group.colors.map((color) => {
                              const isCopied = copiedHex === color.hex;
                              return (
                                <button
                                  key={`${group.id}-${color.hex}`}
                                  onClick={() => handleCopyHex(color.hex)}
                                  onMouseEnter={() => setCursor("pointer")}
                                  onMouseLeave={resetCursor}
                                  style={{ backgroundColor: color.hex }}
                                  className={`group flex h-32 flex-col justify-between rounded-2xl border border-black/10 p-4 text-left transition-transform duration-300 hover:-translate-y-1 ${
                                    color.textDark ? "text-black" : "text-white"
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                                      {color.role}
                                    </span>
                                    {isCopied ? (
                                      <Check className="h-3.5 w-3.5" />
                                    ) : (
                                      <Copy className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-80" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-display text-sm font-semibold">{color.name}</p>
                                    <p className="font-mono text-[11px] uppercase opacity-80">{color.hex}</p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : null
                    )}
                  </div>
                </Reveal>
              ) : (
                <>
                  <Reveal>
                    <p className="mb-6 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                      04 / Color Architecture (Click to Copy)
                    </p>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      {project.colors.map((color) => {
                        const isCopied = copiedHex === color.hex;
                        return (
                          <button
                            key={color.hex}
                            onClick={() => handleCopyHex(color.hex)}
                            onMouseEnter={() => setCursor("pointer")}
                            onMouseLeave={resetCursor}
                            style={{ backgroundColor: color.hex }}
                            className={`group flex h-44 flex-col justify-between rounded-2xl border border-black/10 p-5 text-left transition-transform duration-300 hover:-translate-y-1 ${
                              color.textDark ? "text-black" : "text-white"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                                {color.role}
                              </span>
                              {isCopied ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : (
                                <Copy className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-80" />
                              )}
                            </div>
                            <div>
                              <p className="font-display text-base font-semibold">{color.name}</p>
                              <p className="font-mono text-xs uppercase opacity-80">{color.hex}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </Reveal>

                  {/* Typography Specimen */}
                  <Reveal delay={0.08}>
                    <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 md:p-10">
                      <p className="mb-6 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                        Typography System
                      </p>
                      <div className="grid grid-cols-1 gap-8 border-b border-[var(--border)] pb-8 md:grid-cols-2">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            Display · {project.typography.display.name} ({project.typography.display.weights})
                          </span>
                          <p
                            className={`mt-3 text-4xl leading-tight md:text-5xl ${
                              project.typography.display.name.includes("Serif")
                                ? "font-serif italic"
                                : "font-display font-semibold tracking-[-0.04em]"
                            }`}
                          >
                            {project.typography.display.sample}
                          </p>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            Body · {project.typography.body.name} ({project.typography.body.weights})
                          </span>
                          <p className="mt-3 text-base leading-relaxed text-[var(--fg)]/85 md:text-lg">
                            {project.typography.body.sample}
                          </p>
                          <p className="mt-4 font-mono text-xs tracking-widest text-[var(--fg-muted)]">
                            Aa Bb Cc Dd Ee Ff Gg 0123456789
                          </p>
                        </div>
                      </div>
                      <p className="mt-5 text-sm text-[var(--fg-muted)]">
                        {project.typography.rationale}
                      </p>
                    </div>
                  </Reveal>
                </>
              )}
            </section>

            {/* Applications & Gallery Lightbox */}
            <section id="gallery" className="scroll-mt-28 space-y-8">
              <Reveal>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                    {isBrandSocial ? "03" : "05"} / Applications &amp; Behance Gallery ({project.gallery.length}{" "}
                    {project.gallery.length === 1 ? "Image" : "Images"})
                  </p>
                  {project.gallery.length > 24 && (
                    <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[10px] tracking-wider text-[var(--fg-muted)]">
                      Grid View · Click any image to expand
                    </span>
                  )}
                </div>
                <div className="mb-8 flex flex-wrap gap-2">
                  {project.applications.map((app) => (
                    <span
                      key={app}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </Reveal>

              {project.galleryGroups && project.galleryGroups.length > 0 ? (
                <div className="space-y-14">
                  {/* Interactive Client Filter Tabs */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveGroup("all");
                        playUiSound("click");
                      }}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                        activeGroup === "all"
                          ? "bg-accent-gradient text-white shadow-md"
                          : "border border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--fg)] hover:text-[var(--fg)]"
                      }`}
                    >
                      All Clients ({project.gallery.length})
                    </button>
                    {project.galleryGroups.map((group) => {
                      const count = project.gallery.filter((g) => g.groupId === group.id).length;
                      const isActive = activeGroup === group.id;
                      return (
                        <button
                          key={group.id}
                          type="button"
                          onClick={() => {
                            setActiveGroup(group.id);
                            playUiSound("click");
                          }}
                          style={
                            isActive
                              ? { backgroundColor: group.accent, color: "#FFFFFF" }
                              : { borderColor: `${group.accent}45` }
                          }
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-all hover:opacity-90 ${
                            isActive ? "border-transparent shadow-md" : "text-[var(--fg)]"
                          }`}
                        >
                          {group.title}{" "}
                          <span className="font-mono text-[10px] opacity-75">({count})</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Separated Client Brand Sections */}
                  {project.galleryGroups
                    .filter((group) => activeGroup === "all" || activeGroup === group.id)
                    .map((group, gIdx) => {
                      const groupItems = project.gallery
                        .map((item, globalIdx) => ({ item, globalIdx }))
                        .filter(({ item }) => item.groupId === group.id);
                      if (groupItems.length === 0) return null;

                      return (
                        <div key={group.id} id={`client-${group.id}`} className="scroll-mt-28 space-y-5">
                          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
                            <div>
                              <span
                                style={{ backgroundColor: `${group.accent}18`, color: group.accent }}
                                className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase"
                              >
                                <span
                                  style={{ backgroundColor: group.accent }}
                                  className="h-1.5 w-1.5 rounded-full"
                                />
                                Client 0{gIdx + 1} · {group.sector}
                              </span>
                              <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                                {group.title}
                              </h3>
                            </div>
                            <span className="font-mono text-xs tracking-wider text-[var(--fg-muted)]">
                              {groupItems.length} {groupItems.length === 1 ? "Design" : "Designs"}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            {groupItems.map(({ item, globalIdx }, localIdx) => (
                              <button
                                key={`${item.src}-${globalIdx}`}
                                onClick={() => {
                                  setLightboxIdx(globalIdx);
                                  playUiSound("open");
                                }}
                                onMouseEnter={() => setCursor("view", "OPEN")}
                                onMouseLeave={resetCursor}
                                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] text-left"
                              >
                                <img
                                  src={item.src}
                                  alt={item.alt}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span
                                  style={{ backgroundColor: group.accent }}
                                  className="absolute bottom-2.5 left-2.5 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-medium text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                                >
                                  #{String(localIdx + 1).padStart(2, "0")}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                </div>
              ) : project.gallery.length > 24 ? (
                /* Responsive 3-column gallery grid for huge social media archives (120+ / 327+ slides) */
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {project.gallery.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      onClick={() => {
                        setLightboxIdx(idx);
                        playUiSound("open");
                      }}
                      onMouseEnter={() => setCursor("view", "OPEN")}
                      onMouseLeave={resetCursor}
                      className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] text-left"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/60 px-2 py-0.5 font-mono text-[9px] text-white backdrop-blur-sm opacity-0 transition-opacity group-hover:opacity-100">
                        #{String(idx + 1).padStart(3, "0")}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                /* Classic full-width Behance-style stacked presentation */
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {project.gallery.map((item, idx) => {
                    const isCustomSlide = item.src.includes(`/images/portfolio/${project.slug}/`);
                    return (
                      <Reveal
                        key={`${item.src}-${idx}`}
                        delay={Math.min(idx * 0.04, 0.16)}
                        className={item.aspect === "wide" || isCustomSlide ? "md:col-span-2" : ""}
                      >
                        <button
                          onClick={() => {
                            setLightboxIdx(idx);
                            playUiSound("open");
                          }}
                          onMouseEnter={() => setCursor("view", "LIGHTBOX")}
                          onMouseLeave={resetCursor}
                          className="group block w-full text-left"
                        >
                          <div
                            style={{ backgroundColor: isCustomSlide ? "var(--bg-elevated)" : project.imageBg || "var(--bg-subtle)" }}
                            className={`flex items-center justify-center overflow-hidden rounded-[22px] border border-[var(--border)] ${
                              isCustomSlide
                                ? ""
                                : item.aspect === "wide"
                                ? "aspect-[16/9]"
                                : "aspect-square"
                            } ${
                              !isCustomSlide && (project.imageFit === "contain" || project.imageFit === "poster")
                                ? "p-8 md:p-12"
                                : ""
                            }`}
                          >
                            <img
                              src={item.src}
                              alt={item.alt}
                              loading="lazy"
                              className={`transition-transform duration-700 group-hover:scale-[1.02] ${
                                isCustomSlide
                                  ? "h-auto w-full object-contain"
                                  : project.imageFit === "contain" || project.imageFit === "poster"
                                  ? "h-full w-full object-contain"
                                  : "h-full w-full object-cover"
                              } ${getTreatmentClass(item.treatment)}`}
                            />
                          </div>
                          <p className="mt-3 text-xs text-[var(--fg-muted)]">{item.caption}</p>
                        </button>
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Final Results */}
            <section id="results" className="scroll-mt-28">
              <Reveal>
                <div className="rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-8 md:p-12">
                  <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
                    {isBrandSocial ? "04" : "06"} / Final Results
                  </p>
                  <p className="mt-4 max-w-2xl font-serif text-2xl italic leading-snug text-[var(--fg)] md:text-3xl">
                    {project.results.summary}
                  </p>

                  <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
                    {project.results.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-4xl font-semibold tracking-[-0.04em] md:text-5xl">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-xs text-[var(--fg-muted)]">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </section>
          </div>
        </div>

        {/* Next / Previous Project Switcher */}
        <nav
          aria-label="Adjacent projects"
          className="mt-24 grid grid-cols-1 gap-5 border-t border-[var(--border)] pt-12 md:grid-cols-2"
        >
          <Link
            href={`/projects/${prev.slug}`}
            onMouseEnter={() => setCursor("view", "PREV")}
            onMouseLeave={resetCursor}
            className="group flex items-center justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 transition-colors hover:border-[var(--fg)]"
          >
            <div>
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                <ArrowLeft className="h-3 w-3" /> Previous Project
              </span>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {prev.title}
              </p>
            </div>
            <span className="font-mono text-xs text-[var(--fg-muted)]">{prev.index}</span>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            onMouseEnter={() => setCursor("view", "NEXT")}
            onMouseLeave={resetCursor}
            className="group flex items-center justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 text-right transition-colors hover:border-[var(--fg)]"
          >
            <span className="font-mono text-xs text-[var(--fg-muted)]">{next.index}</span>
            <div>
              <span className="flex items-center justify-end gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                Next Project <ArrowRight className="h-3 w-3" />
              </span>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {next.title}
              </p>
            </div>
          </Link>
        </nav>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[180] flex flex-col justify-between bg-black/95 p-5 text-[#FDFCF6] md:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-white/65">
                {project.title} — {lightboxIdx + 1} / {project.gallery.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomed((z) => !z)}
                  aria-label="Toggle zoom"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => {
                    setLightboxIdx(null);
                    setZoomed(false);
                  }}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
              <img
                src={project.gallery[lightboxIdx].src}
                alt={project.gallery[lightboxIdx].alt}
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[74vh] max-w-full rounded-xl object-contain transition-transform duration-500 ${
                  zoomed ? "scale-150 cursor-zoom-out" : "cursor-zoom-in"
                } ${
                  project.gallery[lightboxIdx].treatment === "monochrome" ? "grayscale" : ""
                }`}
              />

              <button
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + project.gallery.length) % project.gallery.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-md hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setLightboxIdx((lightboxIdx + 1) % project.gallery.length)}
                aria-label="Next image"
                className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-md hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="text-center text-xs text-white/70">
              {project.gallery[lightboxIdx].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
