"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  FileText,
  Moon,
  Search,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { allProjects, siteConfig } from "@/lib/projects";
import { useApp } from "@/components/providers/AppProviders";

export function CommandPalette() {
  const router = useRouter();
  const {
    commandOpen,
    setCommandOpen,
    toggleTheme,
    theme,
    toggleSound,
    soundEnabled,
    scrollToId,
    showRandomQuote,
    notify,
    triggerKonami,
  } = useApp();
  const [query, setQuery] = useState("");

  const closePalette = () => {
    setQuery("");
    setCommandOpen(false);
  };

  const actions = useMemo(() => {
    const base = [
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Featured Projects",
        hint: "4",
        icon: ArrowUpRight,
        run: () => {
          if (window.location.pathname !== "/") router.push("/#projects");
          else scrollToId("projects");
        },
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About & Philosophy",
        hint: "2",
        icon: ArrowUpRight,
        run: () => {
          if (window.location.pathname !== "/") router.push("/#about");
          else scrollToId("about");
        },
      },
      {
        id: "nav-services",
        group: "Navigate",
        label: "Services",
        hint: "3",
        icon: ArrowUpRight,
        run: () => {
          if (window.location.pathname !== "/") router.push("/#services");
          else scrollToId("services");
        },
      },
      {
        id: "nav-process",
        group: "Navigate",
        label: "Design Process",
        hint: "5",
        icon: ArrowUpRight,
        run: () => {
          if (window.location.pathname !== "/") router.push("/#process");
          else scrollToId("process");
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Start a Project / Contact",
        hint: "6",
        icon: ArrowUpRight,
        run: () => {
          if (window.location.pathname !== "/") router.push("/#contact");
          else scrollToId("contact");
        },
      },
      {
        id: "nav-cv",
        group: "Navigate",
        label: "Open Curriculum Vitae (Printable PDF)",
        hint: "CV",
        icon: FileText,
        run: () => router.push("/cv"),
      },
      {
        id: "act-theme",
        group: "Preferences",
        label: theme === "dark" ? "Switch to Editorial Light Mode" : "Switch to Cinema Dark Mode",
        hint: "D",
        icon: theme === "dark" ? Sun : Moon,
        run: toggleTheme,
      },
      {
        id: "act-sound",
        group: "Preferences",
        label: soundEnabled ? "Mute Tactile UI Audio" : "Enable Tactile UI Audio",
        hint: "S",
        icon: soundEnabled ? VolumeX : Volume2,
        run: toggleSound,
      },
      {
        id: "act-copy-email",
        group: "Quick Actions",
        label: `Copy Email (${siteConfig.email})`,
        hint: "Copy",
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(siteConfig.email);
          notify("Email copied to clipboard");
        },
      },
      {
        id: "act-quote",
        group: "Easter Eggs",
        label: "Inspire Me — Random Design Quote",
        hint: "Q",
        icon: Sparkles,
        run: showRandomQuote,
      },
      {
        id: "act-director",
        group: "Easter Eggs",
        label: "Unlock Hidden Director Mode",
        hint: "↑↑↓↓",
        icon: Sparkles,
        run: triggerKonami,
      },
    ];

    const projectItems = allProjects.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projects",
      label: `${project.title} — ${project.categories[0]}`,
      hint: project.year,
      icon: ArrowUpRight,
      run: () => router.push(`/projects/${project.slug}`),
    }));

    const all = [...projectItems, ...base];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [
    notify,
    query,
    router,
    scrollToId,
    showRandomQuote,
    soundEnabled,
    theme,
    toggleSound,
    toggleTheme,
    triggerKonami,
  ]);

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closePalette}
          className="fixed inset-0 z-[160] flex items-start justify-center bg-black/45 px-4 pt-[14vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--fg-muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, section, or action..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--fg-muted)]"
              />
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {actions.length === 0 ? (
                <p className="py-10 text-center text-xs text-[var(--fg-muted)]">
                  No matching projects or commands.
                </p>
              ) : (
                actions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        item.run();
                        closePalette();
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-3.5 w-3.5 text-[var(--fg-muted)]" />
                        <div>
                          <p className="text-sm font-medium">{item.label}</p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                            {item.group}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
