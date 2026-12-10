import React from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const AboutSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 border-t border-outline py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left column: editorial heading */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[02]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>About_Me</span>
            </div>
            <h2
              id="about-heading"
              className="font-display-ax text-5xl tracking-tight text-accent sm:text-6xl lg:text-7xl"
            >
              <span className="title-outline block font-medium">Beyond</span>
              <span className="mt-1 block">The Code.</span>
            </h2>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-dim">
              {PROFILE.stats.academicLevel} · {PROFILE.stats.institution}
            </p>
          </div>

          {/* Right column: editorial narrative + research interests */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-5 border-l border-outline-2 pl-5 font-body text-base leading-relaxed text-accent/85 sm:text-lg">
              <p>{PROFILE.aboutIntro}</p>
              <p className="text-sm text-accent/70 sm:text-base">
                My work bridges rigorous AI/ML research with production software engineering—spanning
                medical imaging and ultrasound signal analysis at IIT Madras Research Park (HTIC),
                object detection and deep learning ensembles, GPU-accelerated computing, and full-stack
                MERN and Supabase applications built for real-world operations.
              </p>
            </div>

            {/* Professional Interests */}
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-outline pb-2 font-mono text-micro uppercase tracking-[0.25em] text-muted">
                <span>Core Focus &amp; Research Interests</span>
                <Cpu className="h-3.5 w-3.5 text-dim" />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROFILE.interests.map((interest, idx) => (
                  <div
                    key={interest}
                    className="group flex items-center gap-3 rounded border border-outline bg-charcoal/50 px-4 py-3 transition-colors hover:border-accent/40"
                  >
                    <span className="font-mono text-micro text-dim group-hover:text-accent">
                      0{idx + 1}
                    </span>
                    <span className="font-body text-sm text-accent/90">{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
