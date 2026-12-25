"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";

const shortcuts = [
  { key: "⌘ / Ctrl + K", desc: "Open Command Palette" },
  { key: "D", desc: "Toggle Light / Cinema Dark Mode" },
  { key: "S", desc: "Toggle Tactile UI Audio" },
  { key: "Q", desc: "Show Random Design Quote" },
  { key: "1 – 6", desc: "Jump Across Sections" },
  { key: "?", desc: "Toggle This Shortcuts Panel" },
  { key: "↑ ↑ ↓ ↓ ← → ← → B A", desc: "Secret Director Mode (Konami)" },
];

export function EasterEggsOverlay() {
  const {
    toastMessage,
    activeQuote,
    clearQuote,
    shortcutsOpen,
    setShortcutsOpen,
    konamiActive,
  } = useApp();

  return (
    <>
      {/* Subtle Konami Director Mode Ambient Aura */}
      <AnimatePresence>
        {konamiActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-0 z-[130] border-[3px] border-amber-400/35 shadow-[inset_0_0_120px_rgba(212,169,79,0.16)]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Bottom Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="glass-surface fixed bottom-6 left-1/2 z-[150] -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--fg)] shadow-xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Random Design Quote */}
      <AnimatePresence>
        {activeQuote && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface fixed right-5 bottom-6 z-[145] max-w-xs rounded-2xl p-5 shadow-2xl md:right-8"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)]">
                <Sparkles className="h-3 w-3" /> Studio Note
              </span>
              <button
                onClick={clearQuote}
                aria-label="Close quote"
                className="text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="font-serif text-lg leading-snug italic text-[var(--fg)]">
              &ldquo;{activeQuote.text}&rdquo;
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--fg-muted)]">
              — {activeQuote.author}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Modal */}
      <AnimatePresence>
        {shortcutsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShortcutsOpen(false)}
            className="fixed inset-0 z-[165] flex items-center justify-center bg-black/50 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3">
                <h3 className="font-display text-lg font-semibold">Keyboard Shortcuts</h3>
                <button
                  onClick={() => setShortcutsOpen(false)}
                  className="text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3">
                {shortcuts.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-[var(--fg-muted)]">{item.desc}</span>
                    <kbd className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-1 font-mono text-[10px] whitespace-nowrap text-[var(--fg)]">
                      {item.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
