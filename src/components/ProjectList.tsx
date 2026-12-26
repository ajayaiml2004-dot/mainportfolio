import { useState } from "react";
import { projects } from "../data/portfolio";
import type { Project } from "../data/portfolio";
import { TechIcon } from "./TechIcon";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `project-panel-${index}`;

  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-start justify-between gap-4 py-6 text-left md:gap-8 md:py-8"
      >
        <span className="flex min-w-0 items-baseline gap-4 md:gap-6">
          <span className="shrink-0 font-mono text-[11px] text-muted/80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0">
            <span
              className={`block text-2xl font-medium leading-tight tracking-[-0.02em] transition-colors md:text-4xl ${
                open ? "text-accent" : "text-text group-hover:text-accent"
              }`}
            >
              {project.name}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-muted md:text-[15px]">
              {project.subtitle}
            </span>
          </span>
        </span>
        <span className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-text md:mt-2.5">
          {open ? "Close" : "Details"}
        </span>
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        inert={!open}
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="max-w-[68ch] pb-9 md:pl-[3.25rem]">
            <p className="text-[15px] leading-relaxed text-text/80">
              {project.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 text-sm leading-relaxed text-muted md:text-[15px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.62em] h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <ul
              aria-label="Tech stack"
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface/40 px-2.5 py-1 font-mono text-[11px] text-text/85"
                >
                  <TechIcon name={tech} className="h-3.5 w-3.5" />
                  {tech}
                </li>
              ))}
            </ul>

            {project.links.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-md border border-line px-4 py-2 text-sm text-text transition-colors hover:border-accent hover:text-accent"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export default function ProjectList() {
  return (
    <ul className="border-t border-line">
      {projects.map((project, index) => (
        <ProjectRow key={project.name} project={project} index={index} />
      ))}
    </ul>
  );
}
