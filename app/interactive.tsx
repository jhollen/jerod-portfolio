"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, type Project } from "./constants";
import { ProjectSchematic } from "./schematics";

const THEME_KEY = "jh-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let isDark = false;
    try {
      const saved = localStorage.getItem(THEME_KEY);
      isDark = saved
        ? saved === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      isDark = false;
    }
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      /* storage unavailable — the choice just will not persist */
    }
  };

  if (!mounted) {
    return <span className="h-9 w-9" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 w-9 items-center justify-center border border-hairline text-ink transition-colors hover:bg-sand"
    >
      {dark ? (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="none">
          <circle cx="8" cy="8" r="2.4" stroke="currentColor" strokeWidth="1" />
          <path
            d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M12.8 3.2l-1.1 1.1M4.3 11.7l-1.1 1.1"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="none">
          <path
            d="M13.2 9.4A5.2 5.2 0 0 1 6.6 2.8 5.4 5.4 0 1 0 13.2 9.4Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      )}
    </button>
  );
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="border border-hairline px-4 py-2 text-sm text-ink transition-colors hover:bg-sand"
    >
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

function Beats({ beats }: { beats: Project["beats"] }) {
  return (
    <ol>
      {beats.map((beat) => (
        <li key={beat.kicker} className="border-t border-hairline py-4 first:border-t-0">
          <p className="font-mono text-[11px] tracking-[0.16em] text-sage uppercase">
            {beat.kicker}
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{beat.body}</p>
        </li>
      ))}
    </ol>
  );
}

function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
      {stack.map((item) => (
        <li key={item} className="font-mono text-[11px] tracking-wide text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        className="modal-backdrop absolute inset-0 bg-ink/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="modal-panel relative max-h-[92vh] w-full overflow-y-auto border border-hairline bg-paper p-6 sm:max-w-3xl md:p-10">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-hairline text-ink transition-colors hover:bg-sand"
        >
          <span aria-hidden="true" className="text-[15px] leading-none">
            ✕
          </span>
        </button>

        <p className="pr-12 font-mono text-[11px] tracking-[0.16em] text-sage uppercase">
          {project.index} · {project.category}
        </p>
        <h3
          id="case-study-title"
          className="mt-2 pr-12 font-display text-3xl leading-tight text-ink md:text-4xl"
        >
          {project.title}
        </h3>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
          {project.summary}
        </p>

        <div className="mt-6">
          <ProjectSchematic id={project.id} surface="sand" />
        </div>

        <div className="mt-6">
          <Beats beats={project.beats} />
        </div>

        <div className="mt-6 border-t border-hairline pt-4">
          <StackList stack={project.stack} />
        </div>
      </div>
    </div>
  );
}

export function WorkSection({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = projects.find((project) => project.id === openId) ?? null;

  return (
    <>
      <div>
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={Math.min(index, 4) * 60}>
            <button
              type="button"
              onClick={() => setOpenId(project.id)}
              aria-haspopup="dialog"
              className="group w-full border-t border-hairline py-7 text-left transition-colors hover:bg-sand/70"
            >
              <span className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2">
                <span className="col-span-2 font-mono text-sm text-sage md:col-span-1">
                  {project.index}
                </span>
                <span className="col-span-10 md:col-span-7">
                  <span className="block font-display text-2xl text-ink decoration-ochre decoration-1 underline-offset-[6px] group-hover:underline md:text-3xl">
                    {project.title}
                  </span>
                  <span className="mt-1.5 block max-w-xl text-sm leading-relaxed text-ink-soft">
                    {project.summary}
                  </span>
                </span>
                <span className="col-span-10 col-start-3 font-mono text-[11px] tracking-[0.14em] text-muted uppercase md:col-span-4 md:col-start-9 md:text-right">
                  {project.category}
                  <span className="ml-3 text-ink group-hover:text-ochre" aria-hidden="true">
                    →
                  </span>
                </span>
              </span>
            </button>
          </Reveal>
        ))}
        <div className="border-t border-hairline" />
      </div>
      {open && <ProjectModal project={open} onClose={() => setOpenId(null)} />}
    </>
  );
}

export { Beats, StackList };
