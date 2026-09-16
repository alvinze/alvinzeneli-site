"use client";

import Image from "next/image";
import { Reveal } from "./Reveal";
import { experience } from "@/lib/content";

type Logo = { label: string; background: string; color: string };

function Badge({ logo, logoSrc, name }: { logo: Logo; logoSrc?: string; name: string }) {
  return (
    <div
      className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl"
      style={{ backgroundColor: logo.background }}
    >
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt={`${name} logo`}
          fill
          sizes="44px"
          className="object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="font-display text-xs tracking-tight"
          style={{ color: logo.color }}
        >
          {logo.label}
        </span>
      )}
    </div>
  );
}

type RoleProps = {
  period: string;
  title: string;
  company: string;
  location: string;
  description?: string;
  logo: Logo;
  logoSrc?: string;
  delay: number;
};

function Role({
  period,
  title,
  company,
  location,
  description,
  logo,
  logoSrc,
  delay,
}: RoleProps) {
  return (
    <Reveal delay={delay} className="border-t border-line py-6 sm:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
        <Badge logo={logo} logoSrc={logoSrc} name={company} />
        <div className="flex-1">
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-stone">
            {period}
          </p>
          <p className="mt-1 font-display text-lg text-ink sm:text-xl">
            {title}
          </p>
          <p className="mt-1 font-sans text-base text-stone">
            {company}
            <span className="text-line"> · </span>
            {location}
          </p>
          {description ? (
            <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-ink/70">
              {description}
            </p>
          ) : null}
        </div>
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
      <div className="mx-auto max-w-6xl">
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
            title={experience.current.title}
            company={experience.current.company}
            location={experience.current.location}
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
              title={role.title}
              company={role.company}
              location={role.location}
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
