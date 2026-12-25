"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useApp } from "@/components/providers/AppProviders";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  cursorLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  onClick,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  ariaLabel,
  cursorLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor, playUiSound } = useApp();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    setCursor(cursorLabel ? "view" : "pointer", cursorLabel || "");
    playUiSound("hover");
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    resetCursor();
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!disabled) playUiSound("click");
    onClick?.(e);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={handleClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={handleClick}
          className={className}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
