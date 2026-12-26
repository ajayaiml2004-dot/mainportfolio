import { useLayoutEffect, useState } from "react";
import { profile, projects } from "../data/portfolio";

type AnswerLink = {
  label: string;
  href: string;
  external?: boolean;
};

type Question = {
  question: string;
  answer: string;
  links: AnswerLink[];
};

const handbook = projects[0];
const handbookLink = handbook.links[0];

const questions: Question[] = [
  {
    question: "What do you build?",
    answer: `${profile.tagline} I've built an end-to-end RAG assistant with document chunking, embeddings, vector similarity search, grounded answer generation and voice input, plus full-stack and mobile apps with React.js, React Native, TypeScript and REST APIs.`,
    links: [],
  },
  {
    question: "Which project should I look at first?",
    answer: `Start with ${handbook.name} — a ${handbook.subtitle}. ${handbook.description} I also ran Qwen3.5 (2B) locally with Ollama in it.`,
    links: [
      ...(handbookLink
        ? [{ label: handbookLink.label, href: handbookLink.href, external: true }]
        : []),
      { label: "See it in Selected work", href: "#work" },
    ],
  },
  {
    question: "What is your tech stack?",
    answer:
      "Python, JavaScript (ES6+), TypeScript, React.js, React Native, Node.js, Express.js, REST APIs and Firebase Authentication, plus Generative AI with RAG pipelines, LLMs, the Gemini API, Qwen3.5 (2B, run locally) with Ollama, embeddings and semantic search.",
    links: [],
  },
  {
    question: "How can I contact you?",
    answer: `Open to Generative AI and full-stack roles, internships and collaborations. Email is the fastest way to reach me: ${profile.email}.`,
    links: [
      { label: profile.email, href: `mailto:${profile.email}` },
      {
        label: profile.phone,
        href: `tel:${profile.phone.replace(/\s+/g, "")}`,
      },
      { label: profile.linkedinLabel, href: profile.linkedin, external: true },
      { label: profile.githubLabel, href: profile.github, external: true },
    ],
  },
];

export function RecruiterPanel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);

  const active = questions[activeIndex];
  const isTyping = visibleChars < active.answer.length;

  useLayoutEffect(() => {
    const answerLength = questions[activeIndex].answer.length;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleChars(answerLength);
      return;
    }

    setVisibleChars(0);
    let frame = 0;
    let start: number | undefined;
    const duration = Math.max(450, Math.min(1400, answerLength * 6));

    const tick = (now: number) => {
      if (start === undefined) start = now;
      const progress = Math.min(1, (now - start) / duration);
      const next = Math.min(
        answerLength,
        Math.max(1, Math.floor(progress * answerLength)),
      );
      setVisibleChars(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  return (
    <div className="rounded-xl border border-line bg-surface/50">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 py-4 md:px-8">
        <h2 className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight text-text">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
          Ask About Me
        </h2>
        <span
          aria-hidden="true"
          className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:inline"
        >
          Pick a question
        </span>
      </div>

      <div className="px-5 py-5 md:px-8 md:py-7">
        <div className="flex flex-wrap justify-end gap-2">
          {questions.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.question}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-expanded={isActive}
                aria-controls="recruiter-answer"
                className={`rounded-2xl rounded-br-sm border px-4 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? "border-accent/60 bg-accent/10 text-text"
                    : "border-line bg-bg text-text/80 hover:border-accent/40 hover:text-text"
                }`}
              >
                {item.question}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 md:mt-6">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-bg font-mono text-[10px] text-muted"
          >
            AK
          </span>
          <div
            id="recruiter-answer"
            className="min-w-0 rounded-2xl rounded-tl-md border border-line bg-bg px-4 py-3 md:px-5 md:py-4"
          >
            <p className="sr-only" aria-live="polite">
              {active.answer}
            </p>
            <p
              aria-hidden="true"
              className="text-sm leading-relaxed text-text/85 md:text-[15px]"
            >
              {active.answer.slice(0, visibleChars)}
              {isTyping && <span className="typing-caret" />}
            </p>

            {!isTyping && active.links.length > 0 && (
              <div className="mt-4 flex flex-col items-start gap-2.5">
                {active.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="max-w-full break-all font-mono text-[11px] leading-relaxed text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {link.label}
                    {link.external ? " ↗" : ""}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
