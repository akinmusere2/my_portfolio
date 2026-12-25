"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useApp } from "@/components/providers/AppProviders";

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function CustomCursor() {
  const { cursorVariant, cursorLabel, konamiActive } = useApp();
  const enabled = useSyncExternalStore(subscribeFinePointer, getFinePointerSnapshot, () => false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.55 });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isExpanded = cursorVariant === "view" || cursorVariant === "drag";
  const ringSize = isExpanded
    ? 86
    : cursorVariant === "pointer"
    ? 52
    : cursorVariant === "text"
    ? 36
    : 32;

  return (
    <div className="pointer-events-none fixed inset-0 z-[140] overflow-hidden" aria-hidden="true">
      {/* Trailing Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.86 : 1,
          opacity: visible && cursorVariant !== "hidden" ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-colors duration-300 ${
          isExpanded
            ? "bg-accent-gradient border-transparent text-white shadow-[0_12px_36px_rgba(255,90,42,0.4)]"
            : konamiActive
            ? "border-amber-400/90 bg-amber-300/20"
            : cursorVariant === "pointer"
            ? "border-[#FF5A2A] bg-[#FF5A2A]/12 backdrop-blur-[2px]"
            : "border-[#2548FF]/55 bg-transparent"
        }`}
      >
        {isExpanded && cursorLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase whitespace-nowrap"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>

      {/* Center Precision Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isExpanded && cursorVariant !== "hidden" ? 1 : 0,
          scale: pressed ? 1.8 : cursorVariant === "pointer" ? 0.5 : 1,
        }}
        className={`fixed top-0 left-0 h-2 w-2 rounded-full ${
          konamiActive ? "bg-amber-400" : "bg-[#FF5A2A]"
        }`}
      />
    </div>
  );
}
