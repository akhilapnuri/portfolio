"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { experience } from "@/content/experience";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const [index, setIndex] = useState(0);
  const job = experience[index];

  // Fade the timeline's edges when it's wider than the screen (mostly phones)
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  function updateEdges() {
    const el = track.current;
    if (!el) return;
    setEdges({
      atStart: el.scrollLeft < 8,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fade = `linear-gradient(to right, ${edges.atStart ? "black" : "transparent"}, black 40px, black calc(100% - 40px), ${edges.atEnd ? "black" : "transparent"})`;

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading>experience</SectionHeading>

      {/* Horizontal timeline: click a stop to see that role */}
      <div
        ref={track}
        onScroll={updateEdges}
        style={{ maskImage: fade, WebkitMaskImage: fade }}
        className="mt-10 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div role="tablist" aria-label="Experience" className="relative flex min-w-max">
          {/* the line running through the dots */}
          <span aria-hidden className="absolute inset-x-0 top-[5px] h-px bg-line" />

          {experience.map((e, i) => {
            const active = i === index;
            return (
              <button
                key={e.id}
                role="tab"
                id={`tab-${e.id}`}
                aria-selected={active}
                aria-controls="experience-panel"
                onClick={() => setIndex(i)}
                className="group relative flex min-w-36 flex-col items-start whitespace-nowrap pr-8 text-left"
              >
                <span className="relative grid size-[11px] place-items-center">
                  <span
                    className={clsx(
                      "size-[11px] rounded-full border-2 transition-colors duration-300",
                      active ? "border-accent bg-accent" : "border-line bg-bg group-hover:border-accent"
                    )}
                  />
                  {/* Ring that slides to whichever stop is selected */}
                  {active && (
                    <motion.span
                      layoutId="experience-ring"
                      className="absolute -inset-[5px] rounded-full border border-accent/50"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </span>
                <span
                  className={clsx(
                    "mt-4 font-display text-sm font-semibold transition-colors duration-300",
                    active ? "text-accent" : "text-text group-hover:text-accent"
                  )}
                >
                  {e.label}
                </span>
                <span className="mt-1 text-xs text-muted">
                  {e.start} – {e.end}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The selected role */}
      <AnimatePresence mode="wait">
        <motion.div
          key={job.id}
          id="experience-panel"
          role="tabpanel"
          aria-labelledby={`tab-${job.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-10 max-w-3xl"
        >
          <h3 className="font-display text-xl font-semibold sm:text-2xl">
            {job.role} <span className="text-accent">@ {job.org}</span>
          </h3>
          <p className="mt-1 text-sm uppercase tracking-wider text-muted">
            {job.start} – {job.end}
          </p>
          {job.team && <p className="mt-1 text-sm text-muted">{job.team}</p>}

          <ul className="mt-6 space-y-4">
            {job.bullets.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden className="text-accent">▹</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {job.project && (
            <a
              href={`#project-${job.project}`}
              className="group mt-8 inline-flex items-center gap-1.5 font-medium text-accent"
            >
              view project
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
