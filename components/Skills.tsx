"use client";

import { Reveal } from "./Reveal";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <section className="border-t border-line px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-sans text-xs uppercase tracking-[0.2em] text-stone sm:text-sm">
            Core Skills
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <Reveal key={skill} delay={0.05 + i * 0.04} y={12}>
              <span className="inline-block rounded-full border border-line px-4 py-2 font-sans text-sm text-ink/80 transition-colors duration-300 hover:border-ink hover:text-ink">
                {skill}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
