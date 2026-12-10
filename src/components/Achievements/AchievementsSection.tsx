import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION } from "@/data/achievements";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const AchievementsSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-outline pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[07]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>Education_And_Milestones</span>
            </div>
            <h2
              id="achievements-heading"
              className="font-display-ax text-4xl text-accent sm:text-6xl"
            >
              Academics &amp; Achievements
            </h2>
          </div>
          <p className="max-w-sm font-mono text-micro uppercase tracking-[0.2em] text-dim">
            Verified academic credentials, GPU honors, IEEE publication, and research milestones.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Education highlight */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="relative rounded-md border border-outline-2 bg-charcoal/90 p-6 shadow-sm sm:p-8 lg:col-span-5"
          >
            <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-accent/40" aria-hidden="true" />
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-accent/40" aria-hidden="true" />

            <div className="flex items-center justify-between border-b border-outline pb-4 font-mono text-micro uppercase tracking-[0.24em] text-muted">
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-accent" />
                <span>Academic_Record</span>
              </span>
              <span className="text-accent">{EDUCATION.status}</span>
            </div>

            <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-accent">
              {EDUCATION.degree}
            </h3>
            <p className="mt-2 font-body text-sm text-accent/80">{EDUCATION.institution}</p>

            <div className="mt-6 rounded border border-outline-2 bg-void/70 p-4">
              <div className="font-mono text-micro uppercase tracking-[0.22em] text-dim">
                Academic Specialization
              </div>
              <div className="mt-1.5 font-mono text-xs font-medium text-accent">
                {EDUCATION.specialization}
              </div>
            </div>
          </motion.div>

          {/* Achievement timeline */}
          <div className="space-y-4 lg:col-span-7">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex gap-4 rounded-md border border-outline bg-charcoal/60 p-5 transition-colors hover:border-outline-2"
              >
                <div className="flex h-9 w-9 flex-none items-center justify-center rounded border border-outline-2 bg-void/70 font-mono text-micro text-accent">
                  {item.index}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-micro uppercase tracking-[0.2em] text-dim">
                      {item.category}
                    </span>
                    <Award className="h-3.5 w-3.5 text-muted" />
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-accent">
                    {item.title}
                  </h3>
                  <p className="font-mono text-micro uppercase tracking-[0.16em] text-muted">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 font-body text-sm text-accent/75">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
