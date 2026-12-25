"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { FaBehance, FaLinkedinIn } from "react-icons/fa6";
import { siteConfig } from "@/lib/projects";
import { useApp } from "@/components/providers/AppProviders";
import { HeroWebGLCanvas } from "@/components/motion/HeroWebGLCanvas";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function HeroSection() {
  const { scrollToId, setCursor, resetCursor, showRandomQuote } = useApp();
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const portraitX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const portraitY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-6, 6]);
  const portraitRotateX = useTransform(smoothY, [-1, 1], [5, -5]);

  const floatX = useTransform(smoothX, [-1, 1], [24, -24]);
  const floatY = useTransform(smoothY, [-1, 1], [18, -18]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const headlineLines = [
    { text: "I build visual", gradient: false, italic: false },
    { text: "identities that", gradient: true, italic: true },
    { text: "people remember.", gradient: false, italic: false },
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="editorial-grid-bg relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-8 md:pt-32 md:pb-12"
    >
      {/* Vibrant Drifting Aurora Mesh Blobs */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="animate-aurora absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#FF5A2A]/22 blur-[110px] dark:bg-[#FF5A2A]/28" />
        <div className="animate-aurora-slow absolute top-16 right-[-8%] h-[540px] w-[540px] rounded-full bg-[#2548FF]/20 blur-[120px] dark:bg-[#2548FF]/26" />
        <div className="animate-aurora absolute bottom-[-10%] left-[32%] h-[420px] w-[420px] rounded-full bg-[#7C3AED]/16 blur-[110px] dark:bg-[#7C3AED]/24" />
        <div className="animate-aurora-slow absolute right-[24%] bottom-[10%] h-[340px] w-[340px] rounded-full bg-[#F59E0B]/18 blur-[100px] dark:bg-[#F59E0B]/18" />
      </div>

      {/* Interactive Three.js Multi-Hue Particle Field */}
      <HeroWebGLCanvas />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7 xl:col-span-7">
          {/* Colorful Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 inline-flex flex-wrap items-center gap-3"
          >
            <span className="glass-surface inline-flex items-center gap-2 rounded-full border-[#10B981]/35 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg)] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              {siteConfig.availability}
            </span>
            <span className="rounded-full bg-[#FF5A2A]/12 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#D93D10] dark:bg-[#FF5A2A]/20 dark:text-[#FF8A65]">
              {siteConfig.location} · {siteConfig.experienceYears} YRS
            </span>
          </motion.div>

          {/* Monumental Headline with Vibrant Gradient Serif Line */}
          <h1 className="font-display text-[clamp(2.9rem,6.6vw,6.4rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-[var(--fg)]">
            {headlineLines.map((line, idx) => (
              <span key={idx} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  initial={{ y: "108%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.22 + idx * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block ${
                    line.italic ? "font-serif font-normal italic tracking-[-0.02em]" : ""
                  } ${line.gradient ? "text-gradient pr-2" : ""}`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Supporting Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] md:text-base"
          >
            {siteConfig.heroSubheadline}
          </motion.p>

          {/* Vibrant Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => scrollToId("projects")}
              cursorLabel="EXPLORE"
              className="bg-accent-gradient group flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(255,90,42,0.55)] transition-transform duration-300 hover:shadow-[0_18px_40px_-10px_rgba(37,72,255,0.5)]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToId("contact")}
              className="glass-surface group flex items-center gap-2.5 rounded-full border-[#2548FF]/30 px-7 py-3.5 text-sm font-medium text-[var(--fg)] transition-all hover:border-[#2548FF] hover:bg-[#2548FF] hover:text-white"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </motion.div>

          {/* Colorful Role Index Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.92 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]"
          >
            {siteConfig.roles.map((role, i) => {
              const dotColors = ["#FF5A2A", "#2548FF", "#10B981", "#F59E0B"];
              return (
                <span key={role} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: dotColors[i % dotColors.length] }}
                  />
                  {role}
                </span>
              );
            })}
          </motion.div>
        </div>

        {/* Right Editorial 3D-Tilt Portrait Showcase (Akinmusere's dramatic orange/cobalt portrait!) */}
        <div
          className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-[450px] xl:col-span-5"
          style={{ perspective: 1200 }}
        >
          {/* Glowing colorful aura ring behind portrait */}
          <div
            className="bg-accent-gradient pointer-events-none absolute -inset-3 rounded-[34px] opacity-35 blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: portraitX,
              y: portraitY,
              rotateY: portraitRotateY,
              rotateX: portraitRotateX,
              transformStyle: "preserve-3d",
            }}
            onMouseEnter={() => setCursor("view", "HELLO")}
            onMouseLeave={resetCursor}
            onClick={showRandomQuote}
            className="group relative aspect-[4/5] overflow-hidden rounded-[28px] border-2 border-white/60 bg-[#121420] shadow-[0_32px_90px_-20px_rgba(37,72,255,0.35)] dark:border-white/20"
          >
            <img
              src="/images/portraits/portrait-headphones-color.jpg"
              alt="Akinmusere Ayomide — Graphic & Brand Identity Designer"
              className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D18]/85 via-transparent to-transparent" />

            {/* Top Floating Pill */}
            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/45 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FF5A2A]" />
              <span className="font-mono text-[9px] tracking-[0.2em] text-white uppercase">
                Creative Director
              </span>
            </div>

            {/* Bottom Name Overlay */}
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-amber-300 uppercase">
                  Ibadan · Nigeria
                </p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-tight">
                  {siteConfig.name}
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#FF5A2A]/85 text-white backdrop-blur-md transition-transform group-hover:rotate-12">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>
          </motion.div>

          {/* Floating Mini Executive Portrait Badge */}
          <motion.div
            style={{ x: floatX, y: floatY }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.82 }}
            className="glass-surface absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl p-2.5 pr-4 shadow-xl sm:flex md:-left-10"
          >
            <img
              src="/images/portraits/portrait-laptop-smile.jpg"
              alt="Akinmusere Ayomide smiling at laptop"
              className="h-12 w-12 rounded-xl object-cover object-top"
            />
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-[#2548FF] dark:text-blue-400">
                10 Behance Projects
              </p>
              <p className="mt-0.5 font-display text-xs font-semibold text-[var(--fg)]">
                4+ Years Crafting Brands
              </p>
            </div>
          </motion.div>

          {/* Floating Real Logo Preview Pill */}
          <motion.div
            style={{ x: portraitX, y: floatY }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="glass-surface absolute top-10 -right-4 hidden items-center gap-2 rounded-full p-2 pr-3.5 shadow-lg md:flex"
          >
            <div className="flex -space-x-2">
              <img
                src="/images/logos/the-oasis-cafe-bakery.jpg"
                alt="The Oasis"
                className="h-7 w-7 rounded-full border-2 border-white bg-white object-contain p-0.5"
              />
              <img
                src="/images/logos/hilltop-immigration.jpg"
                alt="Hilltop"
                className="h-7 w-7 rounded-full border-2 border-white bg-white object-contain p-0.5"
              />
              <img
                src="/images/logos/kingsgate-advisors-institute.jpg"
                alt="Kingsgate"
                className="h-7 w-7 rounded-full border-2 border-white bg-[#000073] object-contain p-0.5"
              />
            </div>
            <span className="font-mono text-[10px] font-medium text-[var(--fg)]">
              26+ Clients
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator Bar */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-[1440px] items-center justify-between px-5 md:mt-10 md:px-10">
        <button
          onClick={() => scrollToId("about")}
          onMouseEnter={() => setCursor("pointer")}
          onMouseLeave={resetCursor}
          className="group flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--fg-muted)] transition-colors hover:text-[#FF5A2A]"
        >
          <span className="relative flex h-9 w-[2px] overflow-hidden rounded-full bg-[var(--border-strong)]">
            <motion.span
              animate={{ y: ["-100%", "180%"] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
              className="bg-accent-gradient h-4 w-full"
            />
          </span>
          <span>Scroll to explore</span>
        </button>

        <div className="hidden items-center gap-6 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)] sm:flex">
          <a
            href={siteConfig.behanceUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link inline-flex items-center gap-1.5 hover:text-[#1769FF]"
          >
            <FaBehance className="h-3.5 w-3.5" />
            <span>Behance</span>
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link inline-flex items-center gap-1.5 hover:text-[#0A66C2]"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
