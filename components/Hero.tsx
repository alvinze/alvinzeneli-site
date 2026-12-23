"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, animate } from "framer-motion";
import { useRef, type MouseEvent } from "react";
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
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pt-[min(6rem,9vh)] pb-[min(2.5rem,4vh)] sm:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
        <div id="about" className="scroll-mt-32">
          <motion.h1
            style={{ y, opacity }}
            className="font-display text-[clamp(1.75rem,3.4vw,3.5rem)] font-light leading-[1.05] tracking-tightest text-ink"
          >
            <span className="block overflow-hidden pb-2">
              <NameLine delay={0.05}>{about.kicker}</NameLine>
            </span>
          </motion.h1>

          <div className="mt-[min(1.5rem,2.5vh)] max-w-xl space-y-[min(1rem,2vh)] font-sans text-[min(0.875rem,2.6vh)] leading-relaxed text-ink/80 sm:text-[min(1rem,2.4vh)]">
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
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("experience");
    if (!target) return;
    event.preventDefault();

    const start = window.scrollY;
    const end =
      target.getBoundingClientRect().top + window.scrollY - 0;

    animate(start, end, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => window.scrollTo(0, value),
    });
  };

  return (
    <motion.a
      href="#experience"
      onClick={handleClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      aria-label="Scroll to experience"
    >
      <span className="text-[10px] uppercase tracking-[0.3em] text-stone transition-colors duration-300 group-hover:text-ink">
        Scroll
      </span>
      <motion.span
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="h-6 w-px bg-stone transition-colors duration-300 group-hover:bg-ink"
      />
    </motion.a>
  );
}
