import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import {
  certifications,
  education,
  navItems,
  profile,
  skillGroups,
} from "./data/portfolio";
import ProjectList from "./components/ProjectList";
import { RecruiterPanel } from "./components/RecruiterPanel";
import { Reveal } from "./components/Reveal";
import { TechIcon } from "./components/TechIcon";

const base = import.meta.env.BASE_URL;

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-text";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm text-text transition-colors hover:border-accent hover:text-accent";

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-16 border-t border-line py-20 md:py-28"
    >
      <div className="grid gap-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-16">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-muted">
            {index}
          </p>
          <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-text md:text-3xl">
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="pb-16 pt-16 md:pb-24 md:pt-24"
    >
      <div className="max-w-3xl">
        <p
          className="rise flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          style={{ animationDelay: "0ms" }}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {profile.role}
        </p>

        <h1
          className="rise mt-6 text-[clamp(3.25rem,10vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.04em] text-text"
          style={{ animationDelay: "90ms" }}
        >
          <span className="block">Ajay</span>
          <span className="block">Kumar R</span>
        </h1>

        <p
          className="rise mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          style={{ animationDelay: "180ms" }}
        >
          {profile.tagline}
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "270ms" }}
        >
          <a href="#work" className={primaryButton}>
            View projects
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-3.5 w-3.5"
            >
              <path
                d="M8 3v10M4.5 9.5 8 13l3.5-3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#contact" className={secondaryButton}>
            Get in touch
          </a>
        </div>
      </div>

      <div
        className="rise mt-16 md:mt-20"
        style={{ animationDelay: "360ms" }}
      >
        <RecruiterPanel />
      </div>
    </section>
  );
}

function About() {
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const apply = () => {
      frame = 0;
      if (reduceQuery.matches) return;

      const rect = photo.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const photoCenter = rect.top + rect.height / 2;
      const distance = Math.abs(photoCenter - viewportHeight / 2);

      const inner = viewportHeight * 0.1;
      const outer = viewportHeight * 0.4;
      const progress = Math.min(1, Math.max(0, (outer - distance) / (outer - inner)));

      photo.style.setProperty("--photo-grayscale", (1 - progress).toFixed(4));
      photo.style.setProperty("--photo-scale", (1 + 0.04 * progress).toFixed(4));
    };

    const requestApply = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", requestApply, { passive: true });
    window.addEventListener("resize", requestApply);
    reduceQuery.addEventListener("change", requestApply);

    return () => {
      window.removeEventListener("scroll", requestApply);
      window.removeEventListener("resize", requestApply);
      reduceQuery.removeEventListener("change", requestApply);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Section id="about" index="01" title="About">
      <Reveal>
        <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-12">
          <div>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              {profile.bio}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
              {profile.location}
            </p>
          </div>
          <img
            ref={photoRef}
            src={`${base}${profile.photo}`}
            alt="Portrait of Ajay Kumar R"
            width={160}
            height={160}
            loading="lazy"
            className="photo-scroll h-36 w-36 rounded-lg border border-line object-cover object-top sm:h-40 sm:w-40"
          />
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Education
            </h3>
            <p className="mt-4 text-lg font-medium leading-snug tracking-[-0.01em] text-text md:text-xl">
              {education.degree}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {education.institution}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {education.detail} · {education.period}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Certifications
            </h3>
            <ul className="mt-4 space-y-4">
              {certifications.map((certification) => (
                <li key={certification.name} className="text-sm leading-relaxed">
                  <span className="text-text">{certification.name}</span>
                  <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {certification.issuer}
                    {certification.year ? ` · ${certification.year}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" index="02" title="Skills">
      <Reveal>
        <dl className="divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-3 py-6 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-8 md:py-7"
            >
              <dt className="pt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px]">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-md border border-line bg-surface/40 px-3 py-1.5 font-mono text-[11px] text-text/90 transition-colors hover:border-muted/60"
                  >
                    <TechIcon name={item} className="h-3.5 w-3.5" />
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

function Work() {
  return (
    <Section id="work" index="03" title="Selected work">
      <Reveal>
        <ProjectList />
      </Reveal>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" index="04" title="Contact">
      <Reveal>
        <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
          Open to Generative AI and full-stack roles, internships and
          collaborations. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className={primaryButton}>
            Email me
          </a>
          <a
            href={`${base}${profile.resume}`}
            download
            className={secondaryButton}
          >
            Download CV
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className={secondaryButton}
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={secondaryButton}
          >
            GitHub
          </a>
        </div>

        <dl className="mt-12 grid max-w-md gap-x-8 gap-y-4 border-t border-line pt-8 text-sm sm:grid-cols-[100px_minmax(0,1fr)]">
          <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Email
          </dt>
          <dd>
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-text transition-colors hover:text-accent"
            >
              {profile.email}
            </a>
          </dd>

          <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Phone
          </dt>
          <dd>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="text-text transition-colors hover:text-accent"
            >
              {profile.phone}
            </a>
          </dd>

          <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Location
          </dt>
          <dd className="text-text/90">{profile.location}</dd>
        </dl>
      </Reveal>
    </Section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-text">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:px-10">
          <a
            href="#top"
            className="text-xs font-medium tracking-tight text-text sm:text-[15px]"
          >
            Ajay Kumar R<span className="text-accent">.</span>
          </a>
          <nav aria-label="Primary">
            <ul className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted sm:gap-7 sm:text-[11px] sm:tracking-[0.14em]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-5 md:px-10">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-8 font-mono text-[10px] uppercase tracking-[0.16em] text-muted md:px-10">
          <p>© 2026 Ajay Kumar R</p>
          <p>{profile.role}</p>
        </div>
      </footer>
    </div>
  );
}
