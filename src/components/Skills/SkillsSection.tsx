import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const SkillsSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-outline pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[06]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>Technical_Stack</span>
            </div>
            <h2
              id="skills-heading"
              className="font-display-ax text-4xl text-accent sm:text-6xl"
            >
              Skills &amp; Expertise
            </h2>
          </div>
          <p className="max-w-sm font-mono text-micro uppercase tracking-[0.2em] text-dim">
            Filter by engineering domain across AI/ML, computer vision, full-stack, and GPU computing.
          </p>
        </div>

        {/* Category filter tabs */}
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            data-cursor="hover"
            className={`rounded border px-3 py-1.5 font-mono text-micro uppercase tracking-[0.2em] transition-colors ${
              selectedId === "all"
                ? "border-accent bg-accent text-void font-semibold"
                : "border-outline-2 bg-charcoal/70 text-muted hover:border-accent/50 hover:text-accent"
            }`}
          >
            All Domains ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(cat.id)}
                data-cursor="hover"
                className={`rounded border px-3 py-1.5 font-mono text-micro uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "border-accent bg-accent text-void font-semibold"
                    : "border-outline-2 bg-charcoal/70 text-muted hover:border-accent/50 hover:text-accent"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skill matrix */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="rounded-md border border-outline bg-charcoal/60 p-5 transition-colors hover:border-outline-2"
            >
              <div className="flex items-center justify-between border-b border-outline pb-3">
                <div>
                  <span className="font-mono text-micro uppercase tracking-[0.24em] text-dim">
                    {cat.code}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-accent">
                    {cat.label}
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 font-mono text-micro uppercase tracking-[0.2em] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                  <span>{cat.items.length} Units</span>
                </span>
              </div>

              <p className="mt-3 font-body text-xs text-muted">{cat.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 rounded border border-outline-2 bg-void/70 px-3 py-1.5 font-mono text-xs text-accent/90 transition-colors hover:border-accent/50"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent/60" aria-hidden="true" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
