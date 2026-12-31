"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { projects } from "@/content/projects";
import { SectionHeading } from "./SectionHeading";
import { TiltCard } from "./TiltCard";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading>projects</SectionHeading>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard className="h-full">
              {/* Transparent card with a thin border, like a frame around the content */}
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line font-display transition-colors duration-300 hover:border-accent/50 hover:bg-surface/60">
                {/* Picture: zooms in slightly on hover */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-1">
                  <h3 className="text-xl font-bold">{p.title}</h3>

                  {/* Winner badge: one small line of yellow text */}
                  {p.award && (
                    <p className="mt-1 text-xs text-accent">
                      🏆 {p.award.event} Winner · {p.award.prize}
                    </p>
                  )}

                  <p className="mt-2 text-sm leading-snug text-muted">{p.description}</p>

                  {/* Links */}
                  <div className="mt-4 flex gap-4">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-text"
                      >
                        {l.label}
                        <span className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>

                  {/* Technologies: one plain line */}
                  <p className="mt-auto pt-4 text-xs text-muted">{p.tags.join(", ")}</p>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
