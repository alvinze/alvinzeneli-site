"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContentRef = useRef<HTMLDivElement>(null);

  // Push the page content down by the menu's height while it's open, so the
  // expanded mobile dropdown doesn't overlap/hide the hero below it.
  useEffect(() => {
    if (menuOpen && menuContentRef.current) {
      document.body.style.paddingTop = `${menuContentRef.current.offsetHeight}px`;
    } else {
      document.body.style.paddingTop = "0px";
    }
    return () => {
      document.body.style.paddingTop = "0px";
    };
  }, [menuOpen]);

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
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 sm:px-10">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-3 sm:gap-4"
          aria-label="Alvin Zeneli — back to top"
        >
          {about.avatar.enabled && about.avatar.src ? (
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line sm:h-14 sm:w-14">
              <Image
                src={about.avatar.src}
                alt={about.avatar.alt}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
          ) : null}
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block whitespace-nowrap font-display text-lg tracking-tight text-ink sm:text-2xl">
              {site.name}
            </span>
            <span className="block truncate font-sans text-xs text-stone sm:text-sm">
              {about.tagline}
              <span className="mx-1.5 hidden text-line sm:inline" aria-hidden="true">
                |
              </span>
              <span className="hidden sm:inline">{about.timeline}</span>
            </span>
            <span className="mt-0.5 block font-sans text-[11px] leading-snug text-stone/80 sm:hidden">
              {about.timeline}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 font-sans text-sm text-ink sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="shrink-0 font-sans text-xs uppercase tracking-[0.2em] text-stone transition-colors duration-300 hover:text-ink sm:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper sm:hidden"
          >
            <div ref={menuContentRef}>
              <ul className="flex flex-col px-6 py-2 font-sans text-sm text-ink">
                {links.map((link) => (
                  <li key={link.href} className="border-b border-line last:border-b-0">
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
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
