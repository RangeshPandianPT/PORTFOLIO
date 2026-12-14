import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Github, Layers } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const ProjectsSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();
  const [expandedId, setExpandedId] = useState<string | null>(FEATURED_PROJECTS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-outline pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[05]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>Featured_Projects</span>
            </div>
            <h2
              id="projects-heading"
              className="font-display-ax text-4xl text-accent sm:text-6xl"
            >
              Selected Systems &amp; Builds
            </h2>
          </div>
          <p className="max-w-sm font-mono text-micro uppercase tracking-[0.2em] text-dim">
            AI security, verifiable LLM observability, medical imaging ensembles, CUDA vision, and enterprise ERP.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between rounded-md border border-outline bg-charcoal/90 p-6 shadow-sm transition-all duration-300 hover:border-accent/45"
              >
                {/* Top technical preview bar */}
                <div>
                  <div className="flex items-center justify-between border-b border-outline pb-4 font-mono text-micro uppercase tracking-[0.2em]">
                    <span className="flex items-center gap-2 text-accent">
                      <span className="text-dim">PRJ_{project.index}</span>
                      <span className="text-dim">/</span>
                      <span className="text-muted">{project.category}</span>
                    </span>
                    <Layers className="h-3.5 w-3.5 text-dim transition-colors group-hover:text-accent" />
                  </div>

                  {/* Visual Architecture Pipeline Strip */}
                  <div className="mt-4 rounded border border-outline bg-void/70 p-3">
                    <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
                      <span>ARCHITECTURE_FLOW</span>
                      <span className="flex items-center gap-1.5 text-accent/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                        <span>PIPELINE</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.pipeline.map((step, stepIdx) => (
                        <React.Fragment key={step}>
                          <span className="rounded border border-outline-2 bg-charcoal/90 px-2 py-1 font-mono text-[10px] text-accent">
                            {step}
                          </span>
                          {stepIdx < project.pipeline.length - 1 && (
                            <ArrowRight className="h-3 w-3 flex-none text-dim" aria-hidden="true" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-accent transition-transform duration-300 group-hover:translate-x-1">
                    {project.index}. {project.title}
                  </h3>

                  <p className="mt-3 font-body text-sm leading-relaxed text-accent/75">
                    {project.shortDescription}
                  </p>

                  {/* Expandable architecture details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 border-t border-outline pt-4">
                          <p className="font-body text-xs leading-relaxed text-muted">
                            {project.detailedDescription}
                          </p>
                          <ul className="space-y-1.5">
                            {project.architectureHighlights.map((hl) => (
                              <li
                                key={hl}
                                className="flex items-start gap-2 font-body text-xs text-accent/80"
                              >
                                <span className="mt-1.5 h-1 w-1 flex-none bg-accent/60" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer: Tech stack + actions */}
                <div className="mt-6 border-t border-outline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-outline-2 bg-void/60 px-2.5 py-1 font-mono text-micro uppercase tracking-[0.14em] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="hover"
                        className="inline-flex items-center gap-1.5 rounded border border-outline-2 px-3 py-1.5 font-mono text-micro uppercase tracking-[0.18em] text-accent transition-colors hover:border-accent hover:bg-accent hover:text-void"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="inline-flex items-center gap-1.5 rounded border border-accent/40 bg-accent/5 px-3 py-1.5 font-mono text-micro uppercase tracking-[0.18em] text-accent transition-colors hover:border-accent hover:bg-accent hover:text-void"
                        >
                          <span>Publication</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(project.id)}
                      data-cursor="hover"
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 font-mono text-micro uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
                    >
                      <span>{isExpanded ? "Hide Details" : "Inspect Details"}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
