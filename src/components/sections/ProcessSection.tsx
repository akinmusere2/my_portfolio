"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/lib/projects";
import { useApp } from "@/components/providers/AppProviders";
import { SplitHeading } from "@/components/motion/RevealText";

export function ProcessSection() {
  const { setCursor, resetCursor, playUiSound } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  const steps = siteConfig.process;
  const active = steps[activeIndex];
  const progressPct = ((activeIndex + 1) / steps.length) * 100;

  const selectStep = (i: number) => {
    setActiveIndex(i);
    playUiSound("click");
  };

  return (
    <section
      id="process"
      className="relative border-t border-[var(--border)] bg-[var(--bg-subtle)]/45 py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#7C3AED]" />
            (04) Design Process
          </span>
          <span>7 Intentional Phases</span>
        </div>

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitHeading
            as="h2"
            className="font-display text-[clamp(2.3rem,4.8vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.04em]"
            lines={[
              "How great",
              <span key="p" className="text-gradient-warm font-serif font-normal italic pr-2">
                identities take shape.
              </span>,
            ]}
          />

          <div className="flex items-center gap-2">
            <button
              onClick={() => selectStep(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous process step"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)] disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => selectStep(Math.min(steps.length - 1, activeIndex + 1))}
              disabled={activeIndex === steps.length - 1}
              aria-label="Next process step"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)] disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Step Rail */}
        <div className="mb-10 overflow-x-auto pb-2">
          <div className="relative min-w-[680px]">
            <div className="absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--border-strong)]" />
            <motion.div
              className="bg-accent-gradient absolute bottom-0 left-0 h-[3px] rounded-full"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="grid grid-cols-7 gap-2">
              {steps.map((step, i) => {
                const isActive = i === activeIndex;
                const isPast = i < activeIndex;
                return (
                  <button
                    key={step.step}
                    onClick={() => selectStep(i)}
                    onMouseEnter={() => setCursor("pointer")}
                    onMouseLeave={resetCursor}
                    className={`group flex flex-col items-start gap-2 pt-2 pb-5 text-left transition-opacity ${
                      isActive ? "opacity-100" : isPast ? "opacity-70" : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <span className="font-mono text-[11px] tracking-[0.16em]">{step.step}</span>
                    <span className="font-display text-sm font-semibold tracking-tight md:text-base">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Phase Showcase Card */}
        <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg-elevated)] p-7 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.step}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-accent-gradient rounded-full px-3.5 py-1 font-mono text-[10px] font-medium tracking-[0.18em] text-white uppercase">
                    Phase {active.step} / 07
                  </span>
                  <span className="rounded-full border border-[var(--border)] px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)] uppercase">
                    {active.duration}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
                  {active.title}
                </h3>
                <p className="mt-3 font-serif text-xl italic text-[var(--fg)]/80 md:text-2xl">
                  {active.tagline}
                </p>
                <p className="mt-5 max-w-2xl text-sm leading-[1.8] text-[var(--fg-muted)] md:text-base">
                  {active.description}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)]/70 p-6 md:p-8 lg:col-span-5">
                <p className="mb-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
                  Phase Deliverables
                </p>
                <ul className="space-y-3.5">
                  {active.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-[var(--border)] pb-3 text-sm font-medium last:border-b-0 last:pb-0"
                    >
                      <span className="bg-accent-gradient flex h-6 w-6 items-center justify-center rounded-full text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
