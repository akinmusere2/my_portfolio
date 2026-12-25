"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";
import { FaBehance, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/lib/projects";
import { useApp } from "@/components/providers/AppProviders";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function Footer() {
  const { setCursor, resetCursor, showRandomQuote, setShortcutsOpen, replayLoader } = useApp();
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} WAT`);
      } catch {
        setLocalTime("WAT");
      }
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg)] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Top Row: Animated Signature + Meta */}
        <div className="flex flex-col justify-between gap-10 border-b border-[var(--border)] pb-14 md:flex-row md:items-end">
          <div className="space-y-4">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--fg-muted)]">
              Crafted with intent in Ibadan, Nigeria
            </p>
            {/* Animated Colorful Calligraphic Signature SVG */}
            <svg
              width="290"
              height="68"
              viewBox="0 0 320 74"
              fill="none"
              className="overflow-visible"
              aria-label="Akinmusere Ayomide Signature"
            >
              <defs>
                <linearGradient id="sigGrad" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FF5A2A" />
                  <stop offset="48%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#2548FF" />
                </linearGradient>
              </defs>
              <motion.path
                d="M12 58 C24 14, 38 10, 44 54 C46 42, 62 34, 68 48 C72 56, 86 44, 92 38 C98 32, 92 54, 104 50 C116 46, 122 22, 128 52 C132 34, 146 32, 152 48 C156 58, 174 34, 186 42 C194 48, 200 56, 212 36 C218 26, 224 46, 232 46 C244 46, 260 36, 298 34"
                stroke="url(#sigGrad)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 2.1, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path
                d="M14 42 C30 38, 48 36, 62 36"
                stroke="url(#sigGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
              />
            </svg>
            <p className="text-xs text-[var(--fg-muted)]">
              {siteConfig.name} — Graphic &amp; Brand Identity Designer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={showRandomQuote}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              className="flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Design Quote</span>
            </button>
            <button
              onClick={() => setShortcutsOpen(true)}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              className="rounded-full border border-[var(--border)] px-4 py-2 font-mono text-[11px] text-[var(--fg-muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)]"
            >
              Shortcuts (?)
            </button>
            <MagneticButton
              onClick={scrollTop}
              ariaLabel="Back to top"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
            >
              <ArrowUp className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} {siteConfig.name}</span>
            <span className="font-mono tabular-nums">{localTime}</span>
            <button
              onClick={replayLoader}
              className="editorial-link transition-colors hover:text-[var(--fg)]"
            >
              Replay Intro
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={siteConfig.behanceUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1.5 transition-colors hover:text-[#1769FF]"
            >
              <FaBehance className="h-3.5 w-3.5" />
              <span>Behance</span>
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1.5 transition-colors hover:text-[#0A66C2]"
            >
              <FaLinkedinIn className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link inline-flex items-center gap-1.5 transition-colors hover:text-[#25D366]"
            >
              <FaWhatsapp className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <Link href="/cv" className="editorial-link transition-colors hover:text-[var(--fg)]">
              Download CV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
