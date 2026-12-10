import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { RESEARCH_PAPERS } from "@/data/research";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const ResearchSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-outline pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[04]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>Research_And_Publications</span>
            </div>
            <h2
              id="research-heading"
              className="font-display-ax text-4xl text-accent sm:text-6xl"
            >
              Scientific Contributions
            </h2>
          </div>
          <p className="max-w-sm font-mono text-micro uppercase tracking-[0.2em] text-dim">
            Medical imaging ensembles, explainable AI, and runtime verification for multi-turn LLM agents.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {RESEARCH_PAPERS.map((paper, idx) => (
            <motion.article
              key={paper.id}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col justify-between rounded-md border border-outline-2 bg-charcoal/90 p-6 shadow-sm sm:p-8"
            >
              {/* Corner accents */}
              <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/40" aria-hidden="true" />
              <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/40" aria-hidden="true" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-4 font-mono text-micro uppercase tracking-[0.2em]">
                  <span className="flex items-center gap-2 text-accent">
                    {paper.link ? (
                      <BookOpen className="h-3.5 w-3.5 text-muted" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5 text-muted" />
                    )}
                    <span>{paper.index}</span>
                  </span>
                  <span className="rounded border border-outline-2 bg-accent/5 px-2.5 py-1 text-muted">
                    {paper.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-accent sm:text-2xl">
                  {paper.title}
                </h3>

                <p className="mt-3 font-body text-sm leading-relaxed text-accent/75">
                  {paper.abstract}
                </p>

                <ul className="mt-5 space-y-2 border-t border-outline pt-4">
                  {paper.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 font-body text-sm text-accent/75"
                    >
                      <span className="mt-2 h-1 w-1 flex-none bg-accent/60" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-outline pt-5">
                <div className="flex flex-wrap gap-2">
                  {paper.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-outline-2 bg-void/70 px-2.5 py-1 font-mono text-micro uppercase tracking-[0.15em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {paper.link && (
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="mt-5 inline-flex items-center gap-2 rounded border border-accent/40 bg-accent/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-colors hover:border-accent hover:bg-accent hover:text-void"
                  >
                    <span>{paper.linkLabel || "Read Publication"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
