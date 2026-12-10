import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const ExperienceSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-outline pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[03]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>Experience_Log</span>
            </div>
            <h2
              id="experience-heading"
              className="font-display-ax text-4xl text-accent sm:text-6xl"
            >
              Applied Research &amp; Engineering
            </h2>
          </div>
          <p className="max-w-sm font-mono text-micro uppercase tracking-[0.2em] text-dim">
            Timeline of research internships, full-stack delivery, and cloud architecture training.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6 before:absolute before:bottom-0 before:left-4 before:top-0 before:w-px before:bg-outline-2 md:before:left-6">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-12 md:pl-16"
            >
              {/* Timeline node */}
              <span
                className="absolute left-2 top-6 flex h-4 w-4 items-center justify-center rounded-full border border-accent/60 bg-void md:left-4"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <div className="rounded-md border border-outline bg-charcoal/60 p-6 transition-colors hover:border-outline-2">
                <div className="flex flex-col justify-between gap-3 border-b border-outline pb-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-micro uppercase tracking-[0.22em] text-dim">
                      <span>[{item.index}]</span>
                      <span>·</span>
                      <span>{item.type}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-accent sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      {item.organization}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center rounded border border-outline-2 bg-void/70 px-3 py-1 font-mono text-micro uppercase tracking-[0.2em] text-accent">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 font-body text-sm leading-relaxed text-accent/80">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 font-body text-sm text-accent/70"
                    >
                      <span className="mt-2 h-1 w-1 flex-none bg-accent/60" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-outline-2 bg-void/60 px-2.5 py-1 font-mono text-micro uppercase tracking-[0.15em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
