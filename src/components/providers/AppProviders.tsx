"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/projects";
import { playTone, unlockAudio } from "@/lib/sound";
import type { DesignQuote } from "@/types/portfolio";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Preloader } from "@/components/motion/Preloader";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { EasterEggsOverlay } from "@/components/ui/EasterEggsOverlay";

gsap.registerPlugin(ScrollTrigger);

export type CursorVariant = "default" | "pointer" | "view" | "drag" | "text" | "hidden";

interface AppContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  cursorVariant: CursorVariant;
  cursorLabel: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (open: boolean) => void;
  konamiActive: boolean;
  triggerKonami: () => void;
  activeQuote: DesignQuote | null;
  showRandomQuote: () => void;
  clearQuote: () => void;
  toastMessage: string | null;
  notify: (msg: string) => void;
  scrollToId: (id: string) => void;
  playUiSound: (type: "hover" | "click" | "open" | "success" | "konami") => void;
  replayLoader: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProviders");
  return ctx;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>("default");
  const [cursorLabel, setCursorLabel] = useState("");
  const [commandOpen, setCommandOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [konamiActive, setKonamiActive] = useState(false);
  const [activeQuote, setActiveQuote] = useState<DesignQuote | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderKey, setLoaderKey] = useState(0);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimeout = useRef<number | null>(null);
  const quoteTimeout = useRef<number | null>(null);

  // Sync theme & session loader flag asynchronously after hydration
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");

      const seenLoader = sessionStorage.getItem("aa-loader-seen");
      if (seenLoader === "1") {
        setLoaderDone(true);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimeout.current) window.clearTimeout(toastTimeout.current);
    toastTimeout.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const playUiSound = useCallback(
    (type: "hover" | "click" | "open" | "success" | "konami") => {
      playTone(type, soundEnabled);
    },
    [soundEnabled]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("aa-theme", next);
      } catch {}
      notify(next === "dark" ? "Cinema Mode enabled" : "Editorial Light Mode enabled");
      return next;
    });
    playTone("click", soundEnabled);
  }, [notify, soundEnabled]);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      unlockAudio();
      playTone("success", true);
    }
    notify(next ? "Tactile audio ON" : "Audio muted");
  }, [notify, soundEnabled]);

  const setCursor = useCallback((variant: CursorVariant, label = "") => {
    setCursorVariant(variant);
    setCursorLabel(label);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorVariant("default");
    setCursorLabel("");
  }, []);

  const showRandomQuote = useCallback(() => {
    const quotes = siteConfig.quotes;
    const pick = quotes[Math.floor(Math.random() * quotes.length)];
    setActiveQuote(pick);
    playTone("open", soundEnabled);
    if (quoteTimeout.current) window.clearTimeout(quoteTimeout.current);
    quoteTimeout.current = window.setTimeout(() => setActiveQuote(null), 6500);
  }, [soundEnabled]);

  const clearQuote = useCallback(() => setActiveQuote(null), []);

  const triggerKonami = useCallback(() => {
    setKonamiActive(true);
    playTone("konami", true);
    notify("Director Mode unlocked — hidden studio aura active.");
    window.setTimeout(() => setKonamiActive(false), 9000);
  }, [notify]);

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -72, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const replayLoader = useCallback(() => {
    sessionStorage.removeItem("aa-loader-seen");
    setLoaderDone(false);
    setLoaderKey((k) => k + 1);
  }, []);

  // Global keyboard shortcuts & Konami code detector
  useEffect(() => {
    const konamiSequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let pointer = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      // Cmd/Ctrl + K always opens command palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
        return;
      }

      if (e.key === "Escape") {
        setCommandOpen(false);
        setShortcutsOpen(false);
        setActiveQuote(null);
        return;
      }

      if (isTyping) return;

      // Konami check
      const expected = konamiSequence[pointer];
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        pointer += 1;
        if (pointer === konamiSequence.length) {
          pointer = 0;
          triggerKonami();
        }
      } else {
        pointer = e.key === konamiSequence[0] ? 1 : 0;
      }

      const key = e.key.toLowerCase();
      if (key === "d") toggleTheme();
      else if (key === "s") toggleSound();
      else if (key === "q") showRandomQuote();
      else if (key === "?") setShortcutsOpen((prev) => !prev);
      else if (key === "1") scrollToId("hero");
      else if (key === "2") scrollToId("about");
      else if (key === "3") scrollToId("services");
      else if (key === "4") scrollToId("projects");
      else if (key === "5") scrollToId("process");
      else if (key === "6") scrollToId("contact");
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollToId, showRandomQuote, toggleSound, toggleTheme, triggerKonami]);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
    try {
      sessionStorage.setItem("aa-loader-seen", "1");
    } catch {}
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        soundEnabled,
        toggleSound,
        cursorVariant,
        cursorLabel,
        setCursor,
        resetCursor,
        commandOpen,
        setCommandOpen,
        shortcutsOpen,
        setShortcutsOpen,
        konamiActive,
        triggerKonami,
        activeQuote,
        showRandomQuote,
        clearQuote,
        toastMessage,
        notify,
        scrollToId,
        playUiSound,
        replayLoader,
      }}
    >
      {!loaderDone && <Preloader key={loaderKey} onComplete={handleLoaderComplete} />}
      <CustomCursor />
      <CommandPalette />
      <EasterEggsOverlay />
      {children}
    </AppContext.Provider>
  );
}
