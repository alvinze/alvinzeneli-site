"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { about, site } from "@/lib/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 80],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.85)"]
  );
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header
      style={{ backgroundColor: background }}
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-line"
        aria-hidden="true"
      />
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-10">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-4"
          aria-label="Alvin Zeneli — back to top"
        >
          {about.avatar.enabled && about.avatar.src ? (
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-line sm:h-14 sm:w-14">
              <Image
                src={about.avatar.src}
                alt={about.avatar.alt}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
          ) : null}
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-xl tracking-tight text-ink sm:text-2xl">
              {site.name}
            </span>
            <span className="hidden truncate font-sans text-sm text-stone md:block">
              {about.tagline}
              <span className="mx-1.5 text-line" aria-hidden="true">
                |
              </span>
              {about.timeline}
            </span>
          </span>
        </a>
        <ul className="flex items-center gap-8 font-sans text-sm text-ink">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}

function NavLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="group relative inline-block py-1">
      <span>{children}</span>
      <span
        className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-500 ease-editorial group-hover:scale-x-100"
        aria-hidden="true"
      />
    </a>
  );
}
