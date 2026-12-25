"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/lib/projects";
import { Reveal, SplitHeading } from "@/components/motion/RevealText";

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/40 py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            (07) Journey
          </span>
          <span>Experience &amp; Education</span>
        </div>

        <div className="mb-16">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.98] font-semibold tracking-[-0.04em]"
            lines={[
              "Multidisciplinary",
              <span key="e" className="text-gradient-cool font-serif font-normal italic pr-2">
                experience timeline.
              </span>,
            ]}
          />
        </div>

        <div ref={containerRef} className="relative pl-7 md:pl-12">
          {/* Base rail */}
          <div className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-[var(--border-strong)] md:left-2.5" />
          {/* Colorful scroll-scrubbed progress rail */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top center" }}
            className="bg-accent-gradient absolute top-2 bottom-2 left-1.5 w-[3px] rounded-full md:left-2.5"
          />

          <div className="space-y-10">
            {siteConfig.experience.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 transition-colors duration-400 hover:border-[var(--border-strong)] md:p-9">
                  {/* Colorful timeline node */}
                  <span
                    style={{
                      borderColor: ["#FF5A2A", "#2548FF", "#10B981", "#F59E0B"][idx % 4],
                    }}
                    className="absolute top-9 -left-[29px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-[3px] bg-[var(--bg)] md:-left-[45px]"
                  />

                  <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 md:flex-row md:items-start">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[var(--border)] px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--fg-muted)]">
                          {item.type}
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--fg-muted)]">
                          {item.location}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-[var(--fg)]/75">
                        {item.organization}
                      </p>
                    </div>

                    <span className="font-mono text-xs tracking-[0.16em] whitespace-nowrap text-[var(--fg-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--fg)]/80 md:text-sm">
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--fg)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
