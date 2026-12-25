"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/projects";
import type { ServiceItem } from "@/types/portfolio";
import { useApp } from "@/components/providers/AppProviders";
import { Reveal, SplitHeading } from "@/components/motion/RevealText";

const serviceAccents = [
  "#FF5A2A", // Brand Identity
  "#2548FF", // Logo Design
  "#E11D48", // Social Media Design
  "#F59E0B", // Print Design
  "#7C3AED", // Marketing Campaigns
  "#10B981", // Creative Strategy
  "#0EA5E9", // Presentation Design
  "#EC4899", // Packaging Concepts
];

function TiltServiceCard({ service, accent }: { service: ServiceItem; accent: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor, scrollToId, playUiSound } = useApp();
  const [hovered, setHovered] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(useTransform(ry, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(rx, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 20 });

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rx.set(px - 0.5);
    ry.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovered(false);
    resetCursor();
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={() => {
          setHovered(true);
          setCursor("pointer");
          playUiSound("hover");
        }}
        onMouseLeave={handleLeave}
        onClick={() => scrollToId("contact")}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          borderTop: `3px solid ${accent}`,
        }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 shadow-sm transition-shadow duration-500 hover:shadow-xl md:p-8"
      >
        {/* Colorful cursor-tracked radial glow */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(280px circle at ${x}% ${y}%, ${accent}20, transparent 70%)`
            ),
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span
              style={{ backgroundColor: `${accent}18`, color: accent }}
              className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em]"
            >
              {service.index}
            </span>
            <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[10px] tracking-wider text-[var(--fg-muted)]">
              {service.timeline}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--fg)] md:text-[1.6rem]">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
            {service.description}
          </p>
        </div>

        <div className="relative z-10 mt-8 border-t border-[var(--border)] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {service.deliverables.map((d) => (
              <span
                key={d}
                className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] text-[var(--fg-muted)]"
              >
                {d}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between text-xs font-medium text-[var(--fg)]">
            <span style={{ color: hovered ? accent : undefined }} className="transition-colors">
              Inquire for project
            </span>
            <motion.span
              animate={{ x: hovered ? 4 : 0, y: hovered ? -4 : 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              style={{
                backgroundColor: hovered ? accent : undefined,
                borderColor: hovered ? accent : undefined,
                color: hovered ? "#FFFFFF" : undefined,
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] transition-colors"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-subtle)]/55 py-24 md:py-36"
    >
      <div
        className="pointer-events-none absolute top-12 right-[10%] h-[360px] w-[360px] rounded-full bg-[#7C3AED]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2548FF]" />
            (02) Services
          </span>
          <span>Capabilities &amp; Craft</span>
        </div>

        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.3rem,4.8vw,4.6rem)] leading-[0.98] font-semibold tracking-[-0.04em]"
            lines={[
              "Strategic design",
              <span key="c" className="text-gradient-cool font-serif font-normal italic pr-2">
                crafted to scale.
              </span>,
            ]}
          />
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--fg-muted)]">
              From a single unforgettable mark to complete print, packaging, and campaign ecosystems — tailored for founders and ambitious teams.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.045}>
              <TiltServiceCard
                service={service}
                accent={serviceAccents[i % serviceAccents.length]}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
