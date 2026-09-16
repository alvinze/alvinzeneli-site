"use client";

import { motion, useScroll, useTransform } from "framer-motion";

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
    ["rgba(247, 245, 241, 0)", "rgba(247, 245, 241, 0.85)"]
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
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <a
          href="#top"
          className="font-display text-sm tracking-tight text-ink"
          aria-label="Alvin Zeneli — back to top"
        >
          Alvin Zeneli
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
