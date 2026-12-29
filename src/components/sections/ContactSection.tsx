"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { FaBehance, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/lib/projects";
import { useApp } from "@/components/providers/AppProviders";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SplitHeading } from "@/components/motion/RevealText";

export function ContactSection() {
  const { notify, setCursor, resetCursor, playUiSound } = useApp();

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Brand Identity",
    budget: "$1,000 – $3,000",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email);
    notify("Email copied to clipboard");
    playUiSound("success");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please review the fields and try again.");
        return;
      }
      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your inquiry has been received. I reply within 24 hours."
      );
      playUiSound("success");
      setForm({
        name: "",
        email: "",
        service: "Brand Identity",
        budget: "$1,000 – $3,000",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network issue — please email directly or try again shortly.");
    }
  };

  const actionPills = [
    {
      label: "Email",
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
      color: "#FF5A2A",
    },
    {
      label: "LinkedIn",
      href: siteConfig.linkedinUrl,
      icon: FaLinkedinIn,
      external: true,
      color: "#0A66C2",
    },
    {
      label: "Behance",
      href: siteConfig.behanceUrl,
      icon: FaBehance,
      external: true,
      color: "#1769FF",
    },
    {
      label: "WhatsApp",
      href: siteConfig.whatsappUrl,
      icon: FaWhatsapp,
      external: true,
      color: "#25D366",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] py-14 md:py-20"
    >
      {/* Colorful Ambient Aurora */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="animate-aurora absolute bottom-[-8%] left-[-6%] h-[460px] w-[460px] rounded-full bg-[#FF5A2A]/16 blur-[120px]" />
        <div className="animate-aurora-slow absolute top-12 right-[-6%] h-[440px] w-[440px] rounded-full bg-[#2548FF]/15 blur-[120px]" />
        <div className="absolute bottom-24 right-[30%] h-[300px] w-[300px] rounded-full bg-[#10B981]/12 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-7 flex items-center justify-between border-b border-[var(--border)] pb-3.5 font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--fg-muted)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5A2A]" />
            (08) Contact
          </span>
          <span>Available for Freelance &amp; Full-time</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Joyful Portrait + Massive Editorial CTA & Action Pills */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div>
              <SplitHeading
                as="h2"
                className="font-display text-[clamp(2.5rem,5.2vw,5rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
                lines={[
                  "Let's create",
                  <span key="c" className="text-gradient font-serif font-normal italic pr-2">
                    something amazing
                  </span>,
                  "together.",
                ]}
              />

              {/* Joyful Headphones Portrait Card */}
              <div className="mt-8 flex flex-col gap-5 rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-lg sm:flex-row sm:items-center">
                <div className="aspect-[4/5] w-full flex-shrink-0 overflow-hidden rounded-2xl sm:h-40 sm:w-32">
                  <img
                    src="/images/portraits/portrait-headphones-joy.jpg"
                    alt="Akinmusere Ayomide smiling joyfully with headphones"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="space-y-3 pr-2">
                  <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                    Hiring a graphic &amp; brand designer or launching something ambitious? Let&apos;s talk timelines, goals, and visual direction.
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] py-1.5 pr-1.5 pl-4">
                    <span className="font-mono text-xs text-[var(--fg)]">
                      {siteConfig.email}
                    </span>
                    <button
                      onClick={handleCopyEmail}
                      onMouseEnter={() => setCursor("pointer")}
                      onMouseLeave={resetCursor}
                      aria-label="Copy email address"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5A2A] text-white transition-transform hover:scale-105"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Colorful Action Pills */}
            <div className="flex flex-wrap gap-3">
              {actionPills.map((pill) => {
                const Icon = pill.icon;
                return (
                  <MagneticButton
                    key={pill.label}
                    href={pill.href}
                    target={pill.external ? "_blank" : undefined}
                    rel={pill.external ? "noreferrer" : undefined}
                    className="relative flex items-center gap-2 overflow-hidden rounded-full px-5 py-3 text-xs font-semibold tracking-wide text-white shadow-md transition-transform duration-300 hover:scale-105"
                  >
                    <span
                      style={{ backgroundColor: pill.color }}
                      className="absolute inset-0 rounded-full"
                    />
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{pill.label}</span>
                  </MagneticButton>
                );
              })}

              <Link
                href="/cv"
                onMouseEnter={() => setCursor("pointer")}
                onMouseLeave={resetCursor}
                className="bg-accent-gradient flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wide text-white shadow-md transition-transform hover:scale-105"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </Link>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 p-7 shadow-[0_24px_70px_-30px_rgba(37,72,255,0.22)] backdrop-blur-md md:p-10">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg"
                  >
                    <CheckCircle2 className="h-7 w-7" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-semibold">Message Received</h3>
                  <p className="mt-2 max-w-sm text-sm text-[var(--fg-muted)]">{feedback}</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-7 rounded-full border border-[var(--border-strong)] px-6 py-2.5 text-xs font-medium transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <input
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                        Your Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[#FF5A2A]"
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                        Email Address *
                      </span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[#2548FF]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                        Inquiry Type
                      </span>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[#7C3AED]"
                      >
                        <option>Brand Identity</option>
                        <option>Logo Design</option>
                        <option>Social Media Design</option>
                        <option>Print &amp; Packaging</option>
                        <option>Presentation Design</option>
                        <option>Full-time Role / Hiring</option>
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                        Estimated Scope
                      </span>
                      <select
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[#10B981]"
                      >
                        <option>Under $1,000</option>
                        <option>$1,000 – $3,000</option>
                        <option>$3,000 – $7,500</option>
                        <option>$7,500+</option>
                        <option>Full-time Compensation</option>
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                      Project Brief *
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your brand, goals, timeline, and anything that inspires you..."
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none transition-colors focus:border-[#FF5A2A]"
                    />
                  </label>

                  {status === "error" && (
                    <p className="text-xs font-medium text-red-600 dark:text-red-400">
                      {feedback}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      onMouseEnter={() => setCursor("pointer")}
                      onMouseLeave={resetCursor}
                      className="bg-accent-gradient flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(255,90,42,0.5)] transition-opacity hover:opacity-95 disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Brief</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
