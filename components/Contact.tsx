"use client";

import { motion } from "framer-motion";
import { TextReveal } from "./TextReveal";
import { Reveal } from "./Reveal";
import { contact } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line px-6 py-32 sm:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-12">
        <div>
          <TextReveal
            as="h2"
            by="word"
            className="font-display text-5xl font-light leading-[1.05] tracking-tightest text-ink sm:text-7xl"
          >
            {contact.heading}
          </TextReveal>
          <Reveal delay={0.2} className="mt-6 max-w-md">
            <p className="font-sans text-base leading-relaxed text-ink/70 sm:text-lg">
              {contact.subheading}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="flex flex-col gap-3 font-display text-2xl text-ink sm:flex-row sm:items-center sm:gap-8 sm:text-3xl">
            <ContactLink href={contact.linkedin} external>
              LinkedIn
            </ContactLink>
            <span className="hidden text-line sm:inline" aria-hidden="true">
              /
            </span>
            <ContactLink href={`mailto:${contact.email}`}>Email</ContactLink>
          </div>

          <div className="mt-3 flex flex-col gap-1 font-sans text-sm text-ink/70 sm:flex-row sm:items-center sm:gap-8">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-ink"
            >
              {formatUrl(contact.linkedin)}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-ink"
            >
              {contact.email}
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.4} className="mx-auto mt-24 max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 font-sans text-xs text-stone sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} Alvin Zeneli</span>
          <span>New York, United States</span>
        </div>
      </Reveal>
    </section>
  );
}

function formatUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

function ContactLink({
  href,
  children,
  external,
}: {
  href: string;
  children: string;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group relative inline-flex w-fit items-center gap-2"
      whileHover="hover"
    >
      <span className="relative overflow-hidden">
        <span className="block">{children}</span>
        <motion.span
          className="absolute inset-x-0 bottom-0 h-px bg-ink"
          initial={{ scaleX: 0 }}
          variants={{ hover: { scaleX: 1 } }}
          style={{ originX: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
      <motion.span
        aria-hidden="true"
        className="inline-block text-ink"
        variants={{ hover: { x: 4, y: -4 } }}
        initial={{ x: 0, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        ↗
      </motion.span>
    </motion.a>
  );
}
