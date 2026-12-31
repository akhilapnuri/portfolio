"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { TypeOnce } from "./TypeOnce";
import { BounceWords } from "./BounceText";
import { DotPortrait } from "./DotPortrait";

export function Hero() {
  return (
    <section
      id="intro"
      className="mx-auto flex min-h-[85vh] max-w-5xl flex-col-reverse items-center justify-center gap-8 px-6 pt-24 md:flex-row md:justify-between md:gap-12"
    >
      {/* Text: left on desktop, below the portrait on phones */}
      <div className="w-full md:max-w-xl">
        <h1 className="font-display text-4xl tracking-tight sm:text-6xl">
          {/* Screen readers read this line; the animated letters are hidden from them */}
          <span className="sr-only">{site.name}</span>
          <span aria-hidden>
            <span className="font-bold text-accent">
              <TypeOnce text={site.name.toLowerCase()} speed={90} />
            </span>
            <span className="cursor-blink ml-1 font-light text-accent">|</span>
          </span>
        </h1>

        {/* Fades in after the name finishes typing */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            <BounceWords text={site.tagline} />
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              { label: "view my resume", href: site.links.resume },
              { label: "github", href: site.links.github },
            ].map((b) => (
              <a
                key={b.label}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-block rounded-md border border-accent px-8 py-3 font-medium text-accent transition duration-300 hover:-translate-y-1 hover:bg-accent/10"
              >
                {b.label}
                <span className="ml-1.5 inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Portrait: right on desktop, on top on phones */}
      <DotPortrait
        src="/images/portrait.png"
        alt={`Portrait of ${site.name} in a graduation cap, drawn in dots`}
      />
    </section>
  );
}
