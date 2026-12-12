import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, GitPullRequest } from "lucide-react";
import { OPEN_SOURCE_CONTRIBUTIONS } from "@/data/opensource";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const OpenSourceSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();

  return (
    <section
      id="opensource"
      aria-labelledby="opensource-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-outline pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[06]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>Open_Source_Contribution</span>
            </div>
            <h2
              id="opensource-heading"
              className="font-display-ax text-4xl text-accent sm:text-6xl"
            >
              Open Source Contribution
            </h2>
          </div>
          <p className="max-w-sm font-mono text-micro uppercase tracking-[0.2em] text-dim">
            Upstream bug fixes, regression tests, and collaborative engineering in open-source ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-md border border-outline-2 bg-charcoal/90 p-6 shadow-sm transition-colors hover:border-accent/45 sm:p-8"
            >
              <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/40" aria-hidden="true" />
              <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/40" aria-hidden="true" />

              <div className="flex flex-col justify-between gap-4 border-b border-outline pb-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-3 font-mono text-micro uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-1.5 text-accent">
                    <GitPullRequest className="h-3.5 w-3.5 text-muted" />
                    <span>{item.index}</span>
                  </span>
                  <span className="text-dim">·</span>
                  <span className="font-semibold text-accent">{item.project}</span>
                  <span className="rounded border border-outline-2 bg-surface px-2 py-0.5 text-muted">
                    {item.reference}
                  </span>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded border border-outline-2 bg-void/60 px-2.5 py-1 font-mono text-micro text-muted">
                  <GitBranch className="h-3 w-3" />
                  <span>{item.branch}</span>
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-accent sm:text-2xl">
                {item.prTitle}
              </h3>

              <p className="mt-3 font-body text-sm leading-relaxed text-accent/80">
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

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-outline pt-5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-outline-2 bg-void/60 px-2.5 py-1 font-mono text-micro uppercase tracking-[0.15em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="inline-flex w-fit items-center gap-2 rounded border border-accent/40 bg-accent/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-colors hover:border-accent hover:bg-accent hover:text-void"
                >
                  <span>View {item.project}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
