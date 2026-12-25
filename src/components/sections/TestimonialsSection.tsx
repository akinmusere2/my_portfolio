"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/projects";
import { useApp } from "@/components/providers/AppProviders";
import { SplitHeading } from "@/components/motion/RevealText";

export function TestimonialsSection() {
  const { setCursor, resetCursor } = useApp();
  const track = [...siteConfig.testimonials, ...siteConfig.testimonials];

  return (
    <section
      id="testimonials"
      className="marquee-wrapper relative overflow-hidden bg-[var(--bg)] py-24 md:py-36"
    >
      <div className="mx-auto mb-14 max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-[var(--border)] pb-5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
            (06) Voices
          </span>
          <span>Client &amp; Partner Reflections</span>
        </div>

        <SplitHeading
          as="h2"
          className="font-display text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.98] font-semibold tracking-[-0.04em]"
          lines={[
            "Trust earned",
            <span key="t" className="text-gradient-warm font-serif font-normal italic pr-2">
              through craft.
            </span>,
          ]}
        />
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg)] to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg)] to-transparent md:w-28" />

      <div className="animate-marquee-left gap-6 px-4">
        {track.map((item, i) => {
          const accents = ["#FF5A2A", "#2548FF", "#10B981", "#7C3AED", "#F59E0B", "#E11D48"];
          const accent = accents[i % accents.length];
          return (
          <article
            key={`${item.id}-${i}`}
            style={{ borderTop: `3px solid ${accent}` }}
            className="glass-surface flex w-[340px] flex-shrink-0 flex-col justify-between rounded-[26px] p-7 shadow-sm transition-transform duration-500 hover:-translate-y-1.5 hover:shadow-xl md:w-[430px] md:p-9"
          >
            <p className="font-serif text-xl leading-[1.45] italic text-[var(--fg)]/90 md:text-[1.42rem]">
              <span style={{ color: accent }} className="mr-1 font-serif text-3xl leading-none">
                &ldquo;
              </span>
              {item.quote}&rdquo;
            </p>

            <div className="mt-8 flex items-end justify-between border-t border-[var(--border)] pt-5">
              <div>
                <p className="font-display text-sm font-semibold">{item.author}</p>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  {item.role} · {item.company}
                </p>
              </div>

              {item.projectSlug && (
                <Link
                  href={`/projects/${item.projectSlug}`}
                  onMouseEnter={() => setCursor("pointer")}
                  onMouseLeave={resetCursor}
                  aria-label={`View ${item.company} case study`}
                  style={{ borderColor: `${accent}45`, color: accent }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
