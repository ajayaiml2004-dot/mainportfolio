import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { EASE_OUT } from "../lib/motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { TechIcon } from "./TechIcon";

function ProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const panelId = `project-panel-${index}`;

  return (
    <li className="border-b border-edge/50 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-start justify-between gap-6 py-6 text-left"
      >
        <span className="min-w-0">
          <span className="block font-display text-3xl leading-tight text-bone transition-colors group-hover:text-lumen md:text-5xl">
            {project.name}
          </span>
          <span className="mt-2 block text-base leading-snug text-haze md:text-lg">
            {project.subtitle}
          </span>
        </span>
        <span className="mt-1.5 shrink-0 text-sm text-haze transition-colors group-hover:text-bone">
          {open ? "Close" : "Details"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.35,
              ease: EASE_OUT,
            }}
            className="overflow-hidden"
          >
            <div className="max-w-[68ch] pb-8">
              <p className="text-base leading-relaxed text-bone/85">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[0.95rem] leading-relaxed text-bone/75"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-lumen"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <ul
                aria-label="Tech stack"
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-full border border-edge/70 px-3 py-1 text-[0.8rem] text-bone/85"
                  >
                    <TechIcon name={tech} className="h-4 w-4" />
                    {tech}
                  </li>
                ))}
              </ul>

              {project.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-edge px-4 py-2 text-sm text-bone transition-colors hover:border-lumen hover:text-lumen"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ProjectList() {
  return (
    <ul>
      {projects.map((project, index) => (
        <ProjectRow key={project.name} project={project} index={index} />
      ))}
    </ul>
  );
}
