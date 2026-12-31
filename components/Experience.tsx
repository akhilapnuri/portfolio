"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { experience, type Role } from "@/content/experience";
import { SectionHeading } from "./SectionHeading";

// Tabs on the left (desktop) or a sideways-scrolling row on top (phones),
// with the selected tab's roles shown beside/below.
export function Experience() {
  const [index, setIndex] = useState(0);
  const tab = experience[index];

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24 font-display">
      <SectionHeading>experience</SectionHeading>

      <div className="mt-10 flex flex-col gap-8 md:flex-row md:gap-10">
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Experience"
          className="-mx-6 flex shrink-0 overflow-x-auto border-b border-line px-6 [scrollbar-width:none] md:mx-0 md:flex-col md:overflow-visible md:border-b-0 md:border-l md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {experience.map((t, i) => {
            const active = i === index;
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active}
                aria-controls="experience-panel"
                onClick={() => setIndex(i)}
                className={clsx(
                  "relative whitespace-nowrap px-5 py-3 text-left text-sm transition-colors duration-200 hover:bg-accent/10 hover:text-accent md:min-w-44",
                  active ? "text-accent" : "text-muted"
                )}
              >
                {t.label}
                {/* Highlight that slides to the selected tab:
                    an underline on phones, a bar on the left on desktop */}
                {active && (
                  <>
                    <motion.span
                      layoutId="experience-tab-underline"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-accent md:hidden"
                    />
                    <motion.span
                      layoutId="experience-tab-bar"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-y-0 -left-px hidden w-0.5 bg-accent md:block"
                    />
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            id="experience-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="min-h-72 flex-1 space-y-9"
          >
            {groupRoles(tab.roles).map((group) => {
              const first = group[0];
              const last = group[group.length - 1];
              const shared = group.length > 1;
              return (
                <div key={`${first.org}-${first.start}`}>
                  {/* Title shown once, even when several roles share it */}
                  <h3 className="text-lg font-semibold sm:text-xl">
                    {first.role} <span className="text-accent">@ {first.org}</span>
                  </h3>
                  <p className="mt-1 text-sm uppercase tracking-wider text-muted">
                    {last.start} – {first.end}
                  </p>
                  {!shared && first.team && <p className="mt-1 text-sm text-muted">{first.team}</p>}

                  {group.map((r) => (
                    <div key={r.start} className={shared ? "mt-5" : undefined}>
                      {/* Subheading per role when the title is shared */}
                      {shared && (
                        <div className="flex flex-wrap items-baseline gap-x-3">
                          <h4 className="text-base font-semibold">{r.team}</h4>
                          <span className="text-xs uppercase tracking-wider text-muted">
                            {r.start} – {r.end}
                          </span>
                        </div>
                      )}

                      <ul className={clsx("space-y-1.5", shared ? "mt-2" : "mt-4")}>
                        {r.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-sm leading-normal text-muted sm:text-[15px]">
                            <span aria-hidden className="text-accent">▹</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {r.projectUrl && (
                        <a
                          href={r.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                        >
                          view project
                          <span className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                            ↗
                          </span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}

            {(tab.blurb || tab.link) && (
              <div>
                {tab.blurb && <p className="leading-normal text-muted">{tab.blurb}</p>}
                {tab.link && <ArrowLink href={tab.link.href}>{tab.link.label}</ArrowLink>}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// Puts roles next to each other with the same title and organization into one group
function groupRoles(roles: Role[]): Role[][] {
  const groups: Role[][] = [];
  for (const r of roles) {
    const current = groups[groups.length - 1];
    if (current && current[0].role === r.role && current[0].org === r.org) current.push(r);
    else groups.push([r]);
  }
  return groups;
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </Link>
  );
}
