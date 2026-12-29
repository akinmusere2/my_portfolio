"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/projects";
import { Reveal, SplitHeading } from "@/components/motion/RevealText";

const barGradients = [
  "linear-gradient(90deg, #FF5A2A, #F59E0B)",
  "linear-gradient(90deg, #2548FF, #06B6D4)",
  "linear-gradient(90deg, #7C3AED, #EC4899)",
  "linear-gradient(90deg, #10B981, #2548FF)",
  "linear-gradient(90deg, #E11D48, #FF5A2A)",
  "linear-gradient(90deg, #F59E0B, #10B981)",
  "linear-gradient(90deg, #2548FF, #7C3AED)",
];

const toolAccents = ["#FF5A2A", "#2548FF", "#7C3AED", "#10B981", "#0EA5E9", "#E11D48", "#F59E0B"];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] py-24 md:py-36"
    >
      <div
        className="pointer-events-none absolute top-24 left-[15%] h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            (05) Craft &amp; Toolkit
          </span>
          <span>Disciplines &amp; Software</span>
        </div>

        <div className="mb-16 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitHeading
              as="h2"
              className="font-display text-[clamp(2.3rem,4.6vw,4.3rem)] leading-[0.98] font-semibold tracking-[-0.04em]"
              lines={[
                "Mastery across",
                <span key="s" className="text-gradient font-serif font-normal italic pr-2">
                  craft &amp; modern tools.
                </span>,
              ]}
            />
          </div>

          {/* Focused Studio Action Portrait */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="group flex items-center gap-4 overflow-hidden rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 shadow-md">
              <div className="h-24 w-32 flex-shrink-0 overflow-hidden rounded-2xl bg-[#15161F]">
                <img
                  src="/images/portraits/portrait-laptop-focus.jpg"
                  alt="Akinmusere Ayomide focused on design work"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pr-2">
                <p className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-[#FF5A2A]">
                  Workflow In Action
                </p>
                <p className="mt-1 font-display text-sm font-semibold leading-snug text-[var(--fg)]">
                  Precision craft paired with modern AI-assisted ideation.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left: Colorful Core Disciplines Progress Bars */}
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
              Core Disciplines
            </p>
            <div className="space-y-6">
              {siteConfig.skills.map((skill, i) => (
                <div key={skill.name} className="group">
                  <div className="mb-2 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-semibold tracking-tight md:text-lg">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[var(--fg-muted)]">{skill.note}</p>
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--fg)]">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 1.05,
                        delay: i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        transformOrigin: "left center",
                        background: barGradients[i % barGradients.length],
                      }}
                      className="h-full w-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Colorful Software Grid */}
          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
              Creative Software &amp; Workflow
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {siteConfig.software.map((tool, i) => {
                const accent = toolAccents[i % toolAccents.length];
                return (
                  <Reveal key={tool.name} delay={i * 0.05}>
                    <div
                      style={{ borderLeft: `3px solid ${accent}` }}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 shadow-sm transition-all duration-400 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-3">
                        {tool.logo ? (
                          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-white p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-110">
                            <img
                              src={tool.logo}
                              alt={`${tool.name} logo`}
                              className="h-full w-full object-contain"
                            />
                          </span>
                        ) : (
                          <span
                            style={{
                              backgroundColor: `${accent}1A`,
                              color: accent,
                            }}
                            className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                          >
                            <Sparkles className="h-5 w-5" />
                          </span>
                        )}
                        <span
                          style={{ color: accent }}
                          className="font-mono text-[11px] font-semibold tabular-nums"
                        >
                          {tool.level}%
                        </span>
                      </div>

                      <div className="mt-5">
                        <h3 className="font-display text-base font-semibold tracking-tight">
                          {tool.name}
                        </h3>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                          {tool.category}
                        </p>
                        <p className="mt-2 text-xs text-[var(--fg-muted)]">{tool.note}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
