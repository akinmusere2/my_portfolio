"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { siteConfig } from "@/lib/projects";
import { Reveal, SplitHeading } from "@/components/motion/RevealText";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

const storyChapters = [
  {
    label: "Philosophy",
    text: siteConfig.designPhilosophy,
    accent: "#FF5A2A",
    bgTint: "rgba(255, 90, 42, 0.06)",
  },
  {
    label: "Career Ambition",
    text: siteConfig.careerGoal,
    accent: "#2548FF",
    bgTint: "rgba(37, 72, 255, 0.06)",
  },
];

const statAccents = ["#FF5A2A", "#2548FF", "#10B981", "#7C3AED", "#F59E0B"];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] py-24 md:py-36"
    >
      {/* Subtle colorful glow */}
      <div
        className="pointer-events-none absolute top-24 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#F59E0B]/12 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-8%] bottom-16 h-[420px] w-[420px] rounded-full bg-[#2548FF]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Eyebrow */}
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5A2A]" />
            (01) About Me
          </span>
          <span>Story · Portraits · Philosophy</span>
        </div>

        {/* Main Asymmetric Layout */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Headline + Main Portrait */}
          <div className="lg:col-span-5">
            <div className="space-y-8 lg:sticky lg:top-28">
              <SplitHeading
                as="h2"
                className="font-display text-[clamp(2.3rem,4.5vw,4.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]"
                lines={[
                  "Designing with",
                  <span key="s" className="text-gradient font-serif font-normal italic pr-2">
                    clarity, warmth
                  </span>,
                  "& conviction.",
                ]}
              />

              {/* Feature Portrait: Smiling at Laptop */}
              <Reveal delay={0.12}>
                <div className="group relative overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[#14161F] shadow-xl">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src="/images/portraits/portrait-laptop-smile.jpg"
                      alt="Akinmusere Ayomide smiling while designing on his laptop"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-[var(--bg-elevated)] px-5 py-3.5">
                    <div>
                      <p className="font-display text-sm font-semibold">Inside the Studio</p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        DEFT Visuals · Ibadan, NG
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2} className="border-l-2 border-[#FF5A2A] pl-5">
                <p className="font-serif text-xl leading-snug italic text-[var(--fg)]/85 md:text-2xl">
                  &ldquo;{siteConfig.aboutIntro}&rdquo;
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Narrative + Secondary Studio Portrait Pair + Philosophy Cards */}
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-6">
              {siteConfig.aboutStory.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="text-base leading-[1.78] text-[var(--fg-muted)] md:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Secondary Real Portrait Gallery Pair */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Reveal delay={0.08}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--bg-subtle)] shadow-md">
                  <img
                    src="/images/portraits/portrait-executive-pose.jpg"
                    alt="Akinmusere Ayomide executive studio portrait"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 text-white">
                    <p className="font-mono text-[9px] tracking-[0.18em] text-amber-300 uppercase">
                      Professional
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold">
                      Strategy &amp; Direction
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--bg-subtle)] shadow-md">
                  <img
                    src="/images/portraits/portrait-chair-bw.jpg"
                    alt="Akinmusere Ayomide editorial seated portrait"
                    className="h-full w-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5 text-white">
                    <p className="font-mono text-[9px] tracking-[0.18em] text-blue-300 uppercase">
                      Editorial
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold">
                      Calm Swiss Precision
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Colorful Philosophy & Goals Strip */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {storyChapters.map((item, i) => (
                <Reveal key={item.label} delay={0.1 + i * 0.1}>
                  <div
                    style={{
                      backgroundColor: item.bgTint,
                      borderColor: `${item.accent}35`,
                    }}
                    className="h-full rounded-2xl border p-6 transition-transform duration-500 hover:-translate-y-1 md:p-7"
                  >
                    <p
                      style={{ color: item.accent }}
                      className="font-mono text-[10px] font-medium tracking-[0.2em] uppercase"
                    >
                      0{i + 1} / {item.label}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--fg)]/85">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Colorful Animated Numbers Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid grid-cols-2 gap-4 md:mt-28 md:grid-cols-5"
        >
          {siteConfig.stats.map((stat, idx) => {
            const accent = statAccents[idx % statAccents.length];
            return (
              <div
                key={stat.label}
                style={{ borderTop: `3px solid ${accent}` }}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg md:p-7"
              >
                <span
                  style={{ color: accent }}
                  className="font-display text-4xl font-bold tracking-[-0.045em] md:text-5xl"
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-[var(--fg)]">{stat.label}</p>
                  <p className="mt-1 font-mono text-[10px] tracking-wider text-[var(--fg-muted)]">
                    {stat.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
