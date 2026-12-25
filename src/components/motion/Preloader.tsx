"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const duration = 1450;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 760);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="loader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#050505] px-6 py-8 text-[#FDFCF6] md:px-12 md:py-10"
          role="status"
          aria-label="Loading portfolio"
        >
          {/* Top hairline meta */}
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] uppercase text-[#9E9D97]">
            <span>Akinmusere Ayomide</span>
            <span>Ibadan · NG</span>
          </div>

          {/* Center animated monogram */}
          <div className="flex flex-col items-center justify-center gap-7">
            <motion.svg
              width="92"
              height="92"
              viewBox="0 0 100 100"
              className="overflow-visible"
              initial={{ scale: 0.92, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.rect
                x="6"
                y="6"
                width="88"
                height="88"
                rx="22"
                fill="none"
                stroke="#FDFCF6"
                strokeWidth="1.2"
                strokeOpacity="0.28"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path
                d="M27 72 L42 28 L57 72 M32 58 L52 58"
                fill="none"
                stroke="#FDFCF6"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path
                d="M46 72 L61 28 L76 72 M51 58 L71 58"
                fill="none"
                stroke="#FDFCF6"
                strokeOpacity="0.58"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, delay: 0.14, ease: [0.65, 0, 0.35, 1] }}
              />
            </motion.svg>

            <p className="font-serif text-xl italic tracking-wide text-[#FDFCF6]/75 md:text-2xl">
              Crafting memorable visual identities
            </p>
          </div>

          {/* Bottom counter & progress beam */}
          <div className="space-y-4">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#9E9D97]">
                Portfolio Edition 2025
              </span>
              <span className="font-display text-5xl font-semibold leading-none tracking-[-0.04em] tabular-nums md:text-7xl">
                {String(progress).padStart(2, "0")}
                <span className="text-xl font-normal text-[#9E9D97] md:text-3xl">%</span>
              </span>
            </div>
            <div className="h-[1px] w-full overflow-hidden bg-white/12">
              <motion.div
                className="h-full bg-[#FDFCF6]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
