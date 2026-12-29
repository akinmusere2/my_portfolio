"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { allProjects, siteConfig } from "@/lib/projects";

export function CVPrintClient() {
  return (
    <div className="min-h-screen bg-[var(--bg)] px-5 pt-20 pb-10 text-[var(--fg)] md:px-10">
      <div className="mx-auto max-w-4xl">
        {/* Action bar (hidden when printing) */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="editorial-link flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[var(--fg-muted)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Save / Print PDF</span>
          </button>
        </div>

        {/* Printable Architectural CV Sheet */}
        <div className="rounded-3xl border border-[var(--border)] bg-white p-8 text-black shadow-xl print:rounded-none print:border-0 print:p-0 print:shadow-none md:p-14">
          <header className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-5">
              <img
                src="/images/portraits/portrait-executive-headshot.jpg"
                alt={siteConfig.name}
                className="h-24 w-24 rounded-2xl border-2 border-[#FF5A2A]/40 object-cover object-top shadow-md"
              />
              <div>
                <h1 className="font-display text-3xl font-bold tracking-[-0.04em] md:text-5xl">
                  {siteConfig.name}
                </h1>
                <p className="mt-1.5 font-serif text-lg italic text-neutral-600 md:text-xl">
                  Senior Graphic Designer · Brand Identity · Visual Direction
                </p>
              </div>
            </div>
            <div className="space-y-1 text-left font-mono text-[11px] text-neutral-600 sm:text-right">
              <p>{siteConfig.location}</p>
              <p>{siteConfig.email}</p>
              <p>{siteConfig.whatsapp}</p>
              <p>behance.net/akinmusereayomide</p>
              <p>linkedin.com/in/akinmusere-ayomide-michael</p>
            </div>
          </header>

          <section className="mt-8 border-b border-black/10 pb-8">
            <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-500">
              Profile Summary
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-800">
              {siteConfig.aboutStory[0]} {siteConfig.aboutStory[1]}
            </p>
          </section>

          <section className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="space-y-7 md:col-span-8">
              <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                Experience &amp; Education
              </h2>
              {siteConfig.experience.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold">{exp.role}</h3>
                    <span className="font-mono text-[10px] text-neutral-500">{exp.period}</span>
                  </div>
                  <p className="font-serif text-sm italic text-neutral-600">
                    {exp.organization} — {exp.location}
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-700">{exp.summary}</p>
                  <ul className="space-y-1 pt-1 text-xs text-neutral-700">
                    {exp.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="pt-4">
                <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                  Selected Projects
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-neutral-800 sm:grid-cols-2">
                  {allProjects.map((p) => (
                    <div key={p.slug}>
                      <span className="font-semibold">{p.title}</span>{" "}
                      <span className="text-neutral-500">({p.categories[0]}, {p.year})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-8 md:col-span-4">
              <div>
                <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                  Core Skills
                </h2>
                <ul className="mt-3 space-y-1.5 text-xs text-neutral-800">
                  {siteConfig.skills.map((s) => (
                    <li key={s.name} className="flex justify-between">
                      <span>{s.name}</span>
                      <span className="font-mono text-neutral-500">{s.level}%</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                  Software Stack
                </h2>
                <ul className="mt-3 space-y-1.5 text-xs text-neutral-800">
                  {siteConfig.software.map((sw) => (
                    <li key={sw.name}>
                      <span className="font-semibold">{sw.name}</span> — {sw.category}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-500">
                  Availability
                </h2>
                <p className="mt-2 text-xs font-medium text-neutral-800">
                  {siteConfig.availability}
                </p>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </div>
  );
}
