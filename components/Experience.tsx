"use client";

import Image from "next/image";
import { Reveal } from "./Reveal";
import { experience } from "@/lib/content";

type Logo = { label: string; background: string; color: string };

function Badge({ logo, logoSrc, name }: { logo: Logo; logoSrc?: string; name: string }) {
  return (
    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-paper p-3 sm:h-20 sm:w-20">
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt={`${name} logo`}
          fill
          sizes="80px"
          className="object-contain p-3"
        />
      ) : (
        <span
          aria-hidden="true"
          className="font-display text-xs tracking-tight text-ink"
          style={{ color: logo.color === "#FFFFFF" ? logo.background : logo.color }}
        >
          {logo.label}
        </span>
      )}
    </div>
  );
}

type RoleProps = {
  period: string;
  company: string;
  title: string;
  team?: string;
  description?: string;
  logo: Logo;
  logoSrc?: string;
  delay: number;
};

function Role({
  period,
  company,
  title,
  team,
  description,
  logo,
  logoSrc,
  delay,
}: RoleProps) {
  return (
    <Reveal delay={delay} className="border-t border-line py-8 sm:py-10">
      <p className="font-sans text-xs uppercase tracking-[0.15em] text-stone">
        {period}
      </p>
      <p className="mt-3 font-display text-2xl text-ink sm:text-3xl">
        {company}
        {team ? (
          <>
            <span className="text-stone"> — </span>
            {team}
          </>
        ) : null}
      </p>
      {title ? (
        <p className="mt-2 font-sans text-sm italic text-stone sm:text-base">
          {title}
        </p>
      ) : null}
      {description ? (
        <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-ink/70 sm:text-base">
          {description}
        </p>
      ) : null}
      <div className="mt-6">
        <Badge logo={logo} logoSrc={logoSrc} name={company} />
      </div>
    </Reveal>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-1 border-t border-line px-6 py-16 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone sm:text-sm">
            Experience
          </h2>
        </Reveal>

        <div className="mt-8 sm:mt-10">
          <Reveal delay={0.05}>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone/70">
              Currently
            </p>
          </Reveal>
          <Role
            period={experience.current.period}
            company={experience.current.company}
            title={experience.current.title}
            team={experience.current.team}
            description={experience.current.description}
            logo={experience.current.logo}
            logoSrc={experience.current.logoSrc}
            delay={0.1}
          />

          <Reveal delay={0.1} className="mt-4">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone/70">
              Previously
            </p>
          </Reveal>
          {experience.previous.map((role, i) => (
            <Role
              key={role.company}
              period={role.period}
              company={role.company}
              title={role.title}
              team={role.team}
              description={role.description}
              logo={role.logo}
              logoSrc={role.logoSrc}
              delay={0.15 + i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
