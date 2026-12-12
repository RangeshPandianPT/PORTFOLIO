import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const AboutSection: React.FC = () => {
  const { reducedMotion } = useSystemConfig();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 border-t border-outline py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left column: Sticky editorial title */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-4 flex items-center gap-3 font-mono text-micro uppercase tracking-[0.28em] text-muted">
              <span>[02]</span>
              <span className="h-px w-8 bg-outline-2" />
              <span>About_Me</span>
            </div>

            <h2
              id="about-heading"
              className="font-display-ax text-5xl leading-[0.86] tracking-tight sm:text-6xl lg:text-7xl"
            >
              <span className="block font-bold text-accent">Beyond</span>
              <span className="title-outline mt-1.5 block font-medium">
                The Code.
              </span>
            </h2>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              AI/ML Researcher &amp; Full-Stack Builder
            </p>
            <p className="mt-1.5 font-mono text-micro uppercase tracking-[0.18em] text-dim">
              {PROFILE.stats.academicLevel} · {PROFILE.stats.institution}
            </p>
          </div>

          {/* Right column: Clean editorial narrative with bold key phrases */}
          <div className="space-y-7 font-body text-base leading-[1.75] text-accent/75 sm:text-lg lg:col-span-7">
            <p>
              I'm <strong className="font-semibold text-accent">Rangesh Pandian P. T.</strong>, a
              Computer Science and Engineering student at{" "}
              <strong className="font-semibold text-accent">
                SRM Institute of Science and Technology
              </strong>{" "}
              pursuing{" "}
              <strong className="font-semibold text-accent">
                Honors in GPU Accelerated Computing
              </strong>
              . My journey started with building modern web applications, which quickly evolved
              into a deeper pursuit of{" "}
              <strong className="font-semibold text-accent">
                practical Artificial Intelligence and Machine Learning
              </strong>
              .
            </p>

            <p>
              As an{" "}
              <strong className="font-semibold text-accent">
                AI Research Intern at IIT Madras Research Park (HTIC)
              </strong>
              <strong className="font-semibold text-accent">
              
              </strong>
              . This research mindset also led to my{" "}
              <strong className="font-semibold text-accent">IEEE Xplore publication</strong> on
              automated liver fibrosis staging using a{" "}
              <strong className="font-semibold text-accent">
                Transformer-based weighted soft voting ensemble
              </strong>{" "}
              with explainable AI.
            </p>  

            <p>
              Beyond training models, I care deeply about making AI systems{" "}
              <strong className="font-semibold text-accent">
                safe, observable, and production-ready
              </strong>
              . From building an{" "}
              <strong className="font-semibold text-accent">AI Agent Security Firewall</strong> and{" "}
              <strong className="font-semibold text-accent">
                runtime verification for multi-turn LLM agents
              </strong>{" "}
              to delivering full-stack{" "}
              <strong className="font-semibold text-accent">MERN + Supabase ERP</strong>{" "}
              platforms and contributing upstream fixes to{" "}
              <strong className="font-semibold text-accent">JupyterLab</strong> and{" "}
              <strong className="font-semibold text-accent">PyTorch Ignite</strong>, I like
              owning the full stack from kernel to interface.
            </p>

            <p>
              Whether it's{" "}
              <strong className="font-semibold text-accent">computer vision</strong>,{" "}
              <strong className="font-semibold text-accent">agentic AI security</strong>, or{" "}
              <strong className="font-semibold text-accent">high-craft web engineering</strong>,
              I'm driven by turning complex research ideas into fast, reliable, real-world tools.
            </p>

            {/* Clean minimal interest tags */}
            <div className="border-t border-outline pt-6">
              <div className="mb-3 font-mono text-micro uppercase tracking-[0.24em] text-dim">
                Core Focus &amp; Research Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-outline-2 bg-charcoal/80 px-3.5 py-1.5 font-mono text-micro uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
