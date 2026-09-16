"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TextReveal } from "./TextReveal";
import { Reveal } from "./Reveal";
import { about, site } from "@/lib/content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Subtle parallax: the name drifts up and softens slightly as you scroll past it.
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center px-6 pt-32 pb-24 sm:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
        <div>
          <Reveal>
            <p
              id="about"
              className="scroll-mt-32 font-sans text-xs uppercase tracking-[0.2em] text-stone sm:text-sm"
            >
              {about.kicker}
            </p>
          </Reveal>

          <motion.h1
            style={{ y, opacity }}
            className="mt-6 font-display text-[15vw] font-light leading-[0.92] tracking-tightest text-ink sm:text-[10vw] lg:text-[6.4vw]"
          >
            <span className="block overflow-hidden">
              <NameLine delay={0.05}>Alvin</NameLine>
            </span>
            <span className="block overflow-hidden">
              <NameLine delay={0.16}>Zeneli</NameLine>
            </span>
          </motion.h1>

          <div className="mt-10 max-w-xl space-y-5 font-sans text-base leading-relaxed text-ink/80 sm:text-lg">
            {about.paragraphs.map((paragraph, i) => (
              <TextReveal
                key={i}
                as="p"
                by="line"
                delay={0.3 + i * 0.08}
                className="text-balance"
              >
                {paragraph}
              </TextReveal>
            ))}
          </div>
        </div>

        {about.photo.enabled && about.photo.src ? (
          <Reveal delay={0.2} className="justify-self-start lg:justify-self-end">
            <div className="relative h-56 w-44 overflow-hidden rounded-sm sm:h-72 sm:w-56">
              <Image
                src={about.photo.src}
                alt={about.photo.alt}
                fill
                sizes="(min-width: 1024px) 224px, 176px"
                className="object-cover grayscale"
                priority
              />
            </div>
          </Reveal>
        ) : null}
      </div>

      <ScrollCue />

      <span className="sr-only">{site.title}</span>
    </section>
  );
}

function NameLine({
  children,
  delay,
}: {
  children: string;
  delay: number;
}) {
  return (
    <motion.span
      className="inline-block"
      initial={{ y: "100%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}

function ScrollCue() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      aria-hidden="true"
    >
      <span className="text-[10px] uppercase tracking-[0.3em] text-stone">
        Scroll
      </span>
      <motion.span
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="h-6 w-px bg-stone"
      />
    </motion.div>
  );
}
