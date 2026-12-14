"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Which edge the reveal starts from. */
  from?: "bottom" | "left";
}

/** Reveals its child with a clip-path wipe the first time it scrolls into view. */
export default function ClipReveal({ children, className = "", delay = 0, from = "bottom" }: ClipRevealProps) {
  const reduce = useReducedMotion();
  const hidden = from === "bottom" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)";
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.3, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}
