"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, Moon, Sun, Volume2, VolumeX, X, ArrowUpRight } from "lucide-react";
import { FaBehance, FaLinkedinIn } from "react-icons/fa6";
import { useApp } from "@/components/providers/AppProviders";
import { siteConfig } from "@/lib/projects";
import { MagneticButton } from "@/components/motion/MagneticButton";

const navItems = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    setCommandOpen,
    scrollToId,
    setCursor,
    resetCursor,
    playUiSound,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    playUiSound("click");
    if (isHome) {
      scrollToId(id);
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 right-0 left-0 z-[100] transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10">
          {/* Left Real Avatar + Name */}
          <Link
            href="/"
            onMouseEnter={() => setCursor("pointer")}
            onMouseLeave={resetCursor}
            className="glass-surface group flex items-center gap-2.5 rounded-full py-1 pr-4 pl-1 transition-all"
          >
            <span className="bg-accent-gradient flex h-8 w-8 items-center justify-center overflow-hidden rounded-full p-[1.5px]">
              <img
                src="/images/portraits/portrait-executive-headshot.jpg"
                alt={siteConfig.name}
                className="h-full w-full rounded-full object-cover object-top"
              />
            </span>
            <span className="hidden text-xs font-semibold tracking-tight sm:block">
              {siteConfig.name}
            </span>
          </Link>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="glass-surface hidden items-center gap-1 rounded-full px-2 py-1.5 lg:flex"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                onMouseEnter={() => {
                  setCursor("pointer");
                  playUiSound("hover");
                }}
                onMouseLeave={resetCursor}
                className="editorial-link rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]"
              >
                {item.label}
              </button>
            ))}
            <Link
              href="/cv"
              onMouseEnter={() => {
                setCursor("pointer");
                playUiSound("hover");
              }}
              onMouseLeave={resetCursor}
              className="editorial-link rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]"
            >
              CV
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCommandOpen(true);
                playUiSound("open");
              }}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              aria-label="Open command palette"
              className="glass-surface hidden items-center gap-2 rounded-full px-3 py-2 text-[11px] font-medium tracking-wider text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)] sm:flex"
            >
              <Command className="h-3.5 w-3.5" />
              <span className="font-mono">K</span>
            </button>

            <button
              onClick={toggleSound}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              aria-label={soundEnabled ? "Mute audio feedback" : "Enable audio feedback"}
              className="glass-surface flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              onClick={toggleTheme}
              onMouseEnter={() => setCursor("pointer")}
              onMouseLeave={resetCursor}
              aria-label="Toggle color mode"
              className="glass-surface flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg)]/80 transition-colors hover:text-[var(--fg)]"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <div className="hidden md:block">
              <MagneticButton
                onClick={() => handleNav("contact")}
                className="bg-accent-gradient flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-90"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            {/* Mobile menu trigger */}
            <button
              onClick={() => {
                setMenuOpen((v) => !v);
                playUiSound("open");
              }}
              aria-label="Toggle menu"
              className="glass-surface flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg)] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Mobile Menu Curtain */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[var(--bg)] px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col gap-3">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.55 }}
                  onClick={() => handleNav(item.id)}
                  className="flex items-baseline justify-between border-b border-[var(--border)] py-3 text-left font-display text-4xl font-semibold tracking-tight"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">0{i + 1}</span>
                </motion.button>
              ))}
              <motion.div
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.55 }}
              >
                <Link
                  href="/cv"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between border-b border-[var(--border)] py-3 font-display text-4xl font-semibold tracking-tight"
                >
                  <span>Curriculum Vitae</span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">06</span>
                </Link>
              </motion.div>
            </nav>

            <div className="flex items-center justify-between text-xs text-[var(--fg-muted)]">
              <span>{siteConfig.location}</span>
              <div className="flex gap-4">
                <a
                  href={siteConfig.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#1769FF]"
                >
                  <FaBehance className="h-3.5 w-3.5" />
                  <span>Behance</span>
                </a>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0A66C2]"
                >
                  <FaLinkedinIn className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
