import { lazy, Suspense } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  certifications,
  education,
  navItems,
  profile,
  skillGroups,
} from "./data/portfolio";
import { EASE_OUT } from "./lib/motion";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import ProjectList from "./components/ProjectList";
import { TechIcon } from "./components/TechIcon";

const OrbScene = lazy(() => import("./components/OrbScene"));

const base = import.meta.env.BASE_URL;

const heroContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

function Section({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-edge/50 py-16 md:py-24"
    >
      <div className="grid gap-6 md:grid-cols-[180px_1fr] md:gap-12">
        <div>
          <h2 className="font-display text-3xl leading-none text-bone md:text-4xl">
            {title}
          </h2>
          {aside}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Hero({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative pb-16 pt-10 lg:flex lg:min-h-[82vh] lg:items-center lg:pb-20 lg:pt-8"
    >
      <motion.div
        className="relative z-10 max-w-2xl"
        variants={heroContainer}
        initial={reducedMotion ? false : "hidden"}
        animate="show"
      >
        <motion.p variants={heroItem} className="text-base text-haze">
          {profile.role}
        </motion.p>

        <motion.h1
          variants={heroItem}
          className="mt-4 font-display text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.88] tracking-[-0.02em] text-bone"
        >
          <span className="block">Ajay</span>
          <span className="block">Kumar R</span>
        </motion.h1>

        <motion.p
          variants={heroItem}
          className="mt-6 max-w-[34ch] text-xl leading-snug text-bone/85 md:text-2xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={heroItem}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex items-center rounded-full bg-lumen px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-bone"
          >
            See work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center rounded-full border border-edge px-5 py-2.5 text-sm text-bone transition-colors hover:border-lumen hover:text-lumen"
          >
            Email me
          </a>
        </motion.div>
      </motion.div>

      <div className="orb-glow pointer-events-none relative mt-8 h-[300px] w-full sm:h-[380px] lg:absolute lg:right-[-14%] lg:top-1/2 lg:mt-0 lg:h-[min(88vh,56vw)] lg:w-[56vw] lg:-translate-y-1/2">
        <Suspense fallback={null}>
          <OrbScene reducedMotion={reducedMotion} />
        </Suspense>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      title="About"
      aside={
        <img
          src={`${base}${profile.photo}`}
          alt="Portrait of Ajay Kumar R"
          width={160}
          height={160}
          loading="lazy"
          className="mt-6 h-40 w-40 rounded-sm border border-edge object-cover object-top grayscale transition-[filter] duration-500 hover:grayscale-0"
        />
      }
    >
      <div className="max-w-[66ch]">
        <p className="text-base leading-relaxed text-bone/85 md:text-lg md:leading-relaxed">
          {profile.bio}
        </p>
        <p className="mt-4 text-sm text-haze">{profile.location}</p>
      </div>

      <div className="mt-12 grid gap-10 border-t border-edge/40 pt-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-medium text-haze">Education</h3>
          <p className="mt-3 font-display text-2xl leading-snug text-bone">
            {education.degree}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-bone/75">
            {education.institution}
          </p>
          <p className="mt-1 text-sm text-haze">
            {education.detail}, {education.period}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium text-haze">Certifications</h3>
          <ul className="mt-3 space-y-3">
            {certifications.map((certification) => (
              <li
                key={certification.name}
                className="text-sm leading-relaxed text-bone/85"
              >
                <span className="text-bone">{certification.name}</span>
                <span className="mt-0.5 block text-haze">
                  {certification.issuer}
                  {certification.year ? `, ${certification.year}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-edge/40">
        {skillGroups.map((group) => (
          <div
            key={group.label}
            className="grid gap-1 py-4 sm:grid-cols-[170px_1fr] sm:gap-6"
          >
            <dt className="pt-0.5 text-sm text-haze">{group.label}</dt>
            <dd className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] leading-relaxed text-bone/85">
              {group.items.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <TechIcon name={item} />
                  <span>{item}</span>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Work() {
  return (
    <Section id="work" title="Selected work">
      <ProjectList />
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="max-w-[60ch]">
        <p className="text-base leading-relaxed text-bone/85 md:text-lg md:leading-relaxed">
          Open to Generative AI and full-stack roles, internships and
          collaborations. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center rounded-full bg-lumen px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-bone"
          >
            Email me
          </a>
          <a
            href={`${base}${profile.resume}`}
            download
            className="inline-flex items-center rounded-full border border-edge px-5 py-2.5 text-sm text-bone transition-colors hover:border-lumen hover:text-lumen"
          >
            Download CV
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-edge px-5 py-2.5 text-sm text-bone transition-colors hover:border-lumen hover:text-lumen"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-edge px-5 py-2.5 text-sm text-bone transition-colors hover:border-lumen hover:text-lumen"
          >
            GitHub
          </a>
        </div>

        <dl className="mt-10 grid gap-3 text-sm sm:grid-cols-[100px_1fr] sm:gap-x-6 sm:gap-y-2">
          <dt className="text-haze">Email</dt>
          <dd>
            <a
              href={`mailto:${profile.email}`}
              className="text-bone transition-colors hover:text-lumen"
            >
              {profile.email}
            </a>
          </dd>

          <dt className="text-haze">Location</dt>
          <dd className="text-bone/85">{profile.location}</dd>
        </dl>
      </div>
    </Section>
  );
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="min-h-screen overflow-x-clip bg-ink text-bone">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lumen focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-edge/40 bg-ink/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4 md:px-10">
          <a
            href="#top"
            className="font-display text-xl leading-none text-bone md:text-2xl"
          >
            Ajay Kumar R
          </a>
          <nav aria-label="Primary">
            <ul className="flex items-center gap-4 text-[0.8rem] text-haze sm:text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-bone"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="relative border-l border-edge/50 pl-5 md:pl-10">
          <Hero reducedMotion={reducedMotion} />
          <About />
          <Skills />
          <Work />
          <Contact />
        </div>
      </main>

      <footer className="border-t border-edge/50">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-haze md:px-10">
          <p>© 2026 Ajay Kumar R</p>
        </div>
      </footer>
    </div>
  );
}
