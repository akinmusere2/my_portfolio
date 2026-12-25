"use client";

import { siteConfig } from "@/lib/projects";

export function ClientsMarquee() {
  const rowA = [...siteConfig.clients, ...siteConfig.clients, ...siteConfig.clients];
  const rowB = [
    ...[...siteConfig.clients].reverse(),
    ...[...siteConfig.clients].reverse(),
    ...[...siteConfig.clients].reverse(),
  ];

  return (
    <section
      aria-label="Selected clients"
      className="marquee-wrapper relative overflow-hidden border-t border-b border-[var(--border)] bg-[var(--bg-subtle)]/40 py-16 md:py-24"
    >
      <div className="mx-auto mb-10 max-w-[1440px] px-5 md:px-10">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span>Trusted By Ambitious Brands</span>
          <span>Original Client Logos</span>
        </div>
      </div>

      {/* Fade Edge Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--bg)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--bg)] to-transparent" />

      <div className="space-y-5">
        {/* Row 1: Real Cropped Logos */}
        <div className="animate-marquee-left items-center gap-6">
          {rowA.map((client, i) => (
            <div
              key={`${client.name}-a-${i}`}
              className="group flex min-w-[270px] items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 pr-6 transition-all duration-400 hover:-translate-y-0.5 hover:border-[var(--fg)]"
            >
              {client.logo && (
                <div
                  style={{ backgroundColor: client.logoBg || "#FFFFFF" }}
                  className="flex h-16 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/10 p-2"
                >
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold tracking-[-0.02em] text-[var(--fg)]">
                  {client.name}
                </p>
                <p className="truncate font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--fg-muted)]">
                  {client.sector}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Reversed Real Logos */}
        <div className="animate-marquee-right items-center gap-6">
          {rowB.map((client, i) => (
            <div
              key={`${client.name}-b-${i}`}
              className="group flex min-w-[260px] items-center justify-between gap-4 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] py-2 pr-6 pl-2.5 transition-all duration-400 hover:border-[var(--fg)]"
            >
              <div className="flex items-center gap-3.5">
                {client.logo && (
                  <div
                    style={{ backgroundColor: client.logoBg || "#FFFFFF" }}
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/10 p-1.5"
                  >
                    <img
                      src={client.logo}
                      alt={`${client.name} mark`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <span className="font-serif text-lg italic text-[var(--fg)]/80 transition-colors group-hover:text-[var(--fg)]">
                  {client.name}
                </span>
              </div>
              <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--fg-muted)]">
                {client.sector}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
