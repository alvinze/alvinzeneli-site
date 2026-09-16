"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

type TextRevealProps = {
  children: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  delay?: number;
  /** Split by "word" (default) or "line" (whole block reveals as one unit). */
  by?: "word" | "line";
};

const container = (staggerChildren: number, delayChildren: number): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

const word: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Reveals text word-by-word with a soft upward wipe, triggered once when the
 * element enters the viewport. Reduced motion is handled globally in
 * globals.css, which collapses all animation/transition durations to ~0.
 */
export function TextReveal({
  children,
  as = "p",
  className,
  delay = 0,
  by = "word",
}: TextRevealProps) {
  const units = by === "word" ? children.split(" ") : [children];

  // Each word gets its own overflow-hidden box (an inline-block establishes its
  // own formatting context, so a trailing space placed *inside* one of these
  // boxes gets collapsed away — that's what caused "Let's connect." to render
  // as "Let'sconnect."). The fix: emit the space as a plain sibling text node
  // *between* the boxes instead, where normal whitespace rules keep it intact.
  const content: ReactNode = units.flatMap((unit, i) => {
    const box = (
      <span
        key={`word-${i}`}
        className="inline-block overflow-hidden align-top"
        aria-hidden="true"
      >
        <motion.span className="inline-block" variants={word}>
          {unit}
        </motion.span>
      </span>
    );
    const isLast = i === units.length - 1;
    return by === "word" && !isLast ? [box, " "] : [box];
  });

  const shared = {
    className,
    initial: "hidden" as const,
    whileInView: "visible" as const,
    viewport: { once: true, margin: "-10% 0px -10% 0px" },
    variants: container(by === "word" ? 0.045 : 0, delay),
    "aria-label": children,
  };

  switch (as) {
    case "h1":
      return <motion.h1 {...shared}>{content}</motion.h1>;
    case "h2":
      return <motion.h2 {...shared}>{content}</motion.h2>;
    case "span":
      return <motion.span {...shared}>{content}</motion.span>;
    case "p":
    default:
      return <motion.p {...shared}>{content}</motion.p>;
  }
}
