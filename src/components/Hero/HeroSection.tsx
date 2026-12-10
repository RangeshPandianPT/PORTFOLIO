import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import profileImg from "@/assets/rangesh-profile.jpeg";
import { PROFILE } from "@/data/profile";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { FEATURED_PROJECTS } from "@/data/projects";
import { RESEARCH_PAPERS } from "@/data/research";
import { useSystemConfig } from "@/hooks/useSystemConfig";
import { ScrambleText } from "@/components/chrome/ScrambleText";

const AnimatedCounter: React.FC<{ target: number }> = ({ target }) => {
  const [val, setVal] = useState(0);
  const { entered, reducedMotion } = useSystemConfig();

  useEffect(() => {
    if (!entered) return;
    if (reducedMotion) {
      setVal(target);
      return;
    }
    let current = 0;
    const stepTime = Math.max(40, Math.floor(600 / Math.max(1, target)));
    const id = window.setInterval(() => {
      current += 1;
      setVal(current);
      if (current >= target) window.clearInterval(id);
    }, stepTime);
    return () => window.clearInterval(id);
  }, [entered, target, reducedMotion]);

  return <span className="tabular-nums">{val.toString().padStart(2, "0")}</span>;
};

export const HeroSection: React.FC = () => {
  const { scrollToSection, perfTier, reducedMotion } = useSystemConfig();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (perfTier === "saver" || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setMouseOffset({ x, y });
  };

  const tickerItems = [
    { tag: "Availability", value: "Open for Research & Dev" },
    { tag: "Academic_ID", value: "3rd Year B.Tech CSE · SRMIST" },
    { tag: "Current_Role", value: "AI Research Intern · HTIC" },
    { tag: "Core_Focus", value: "AI / ML · Full Stack · CUDA" },
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      aria-labelledby="home-title"
      className="relative isolate min-h-[100dvh] w-full overflow-hidden pb-24 pt-28 sm:pt-32 lg:pb-20"
    >
      {/* Translucent left glass panel (Axevia signature) */}
      <div
        className="pointer-events-none absolute inset-4 z-[2] hidden rounded-md border border-outline bg-charcoal/55 shadow-sm backdrop-blur-[2px] lg:inset-8 lg:block lg:w-[calc(52%-2rem)]"
        aria-hidden="true"
      >
        <span className="home-panel-rule" />
      </div>

      {/* Main grid container */}
      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14">
        {/* Left: Expressive Typography + Intro + Actions */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability pill */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded border border-outline-2 bg-charcoal/80 px-3 py-1.5 font-mono text-micro uppercase tracking-[0.25em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
            <span>{PROFILE.title}</span>
          </div>

          <h1
            id="home-title"
            className="font-display-ax text-[clamp(2.8rem,6.2vw,6.2rem)] leading-[0.84] tracking-tight"
          >
            <span className="title-outline block font-medium">
              {PROFILE.headlineTop}
            </span>
            <span className="mt-2 block font-bold text-accent">
              {PROFILE.headlineBottom}
            </span>
          </h1>

          {/* Technical tags between hairline rules */}
          <div className="mt-6 flex items-center gap-3 overflow-x-auto whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em] text-accent/70">
            <span className="h-px w-8 flex-none bg-accent/30" aria-hidden="true" />
            <span>
              [ {PROFILE.heroTags.join(" · ")} ]
            </span>
            <span className="h-px flex-1 bg-accent/20" aria-hidden="true" />
          </div>

          {/* Supporting intro with vertical hairline rule */}
          <p className="relative mt-5 max-w-xl border-l border-accent/25 pl-4 font-body text-sm leading-relaxed text-accent/75 sm:ml-6 sm:text-base">
            {PROFILE.heroIntro}
          </p>

          {/* Two navigation actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:ml-6">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              data-cursor="hover"
              className="group inline-flex items-center gap-2.5 rounded border border-accent bg-accent px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-void transition-all hover:bg-transparent hover:text-accent"
            >
              <span>
                <ScrambleText text="Explore My Work" />
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              data-cursor="hover"
              className="inline-flex items-center gap-2.5 rounded border border-outline-2 bg-charcoal/80 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent transition-colors hover:border-accent"
            >
              <Mail className="h-3.5 w-3.5 text-muted" />
              <span>
                <ScrambleText text="Get In Touch" />
              </span>
            </button>
          </div>

          {/* Scroll indicator */}
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            data-cursor="hover"
            className="mt-10 hidden items-center gap-2 font-mono text-micro uppercase tracking-[0.28em] text-dim transition-colors hover:text-accent lg:inline-flex"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            <span>Scroll to explore workspace</span>
          </button>
        </motion.div>

        {/* Right: Profile Visual + Developer Statistics HUD */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:col-span-5"
        >
          {/* Technical Portrait Frame using user's actual photo */}
          <div
            className="relative overflow-hidden rounded-md border border-outline-2 bg-charcoal/70 p-2"
            style={{
              transform:
                perfTier === "high" && !reducedMotion
                  ? `translate3d(${mouseOffset.x * 0.4}px, ${mouseOffset.y * 0.4}px, 0)`
                  : undefined,
              transition: "transform 0.25s ease-out",
            }}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-void sm:aspect-[16/10] lg:aspect-[4/3]">
              <img
                src={profileImg}
                alt="Rangesh Pandian P. T."
                className="h-full w-full object-cover object-top grayscale contrast-115 transition-all duration-700 hover:grayscale-0"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                aria-hidden="true"
              />
              {/* HUD overlay labels */}
              <div className="absolute left-3 top-3 flex items-center gap-2 rounded border border-outline-2 bg-charcoal/85 px-2.5 py-1 font-mono text-micro uppercase tracking-[0.2em] text-accent backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
                <span>SUBJECT_ID // RP_01</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between font-mono text-micro uppercase tracking-[0.2em]">
                <div>
                  <div className="font-semibold text-white">{PROFILE.name}</div>
                  <div className="text-white/75">SRMIST · Kattankulathur</div>
                </div>
                <span className="text-white/70">VERIFIED</span>
              </div>
            </div>
          </div>

          {/* Developer Statistics HUD */}
          <aside
            aria-label="Developer Statistics"
            className="relative rounded-md border border-outline bg-charcoal/90 p-4 font-mono uppercase shadow-sm backdrop-blur-md"
          >
            {/* Corner brackets */}
            <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-accent/40" aria-hidden="true" />
            <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-accent/40" aria-hidden="true" />

            <div className="flex items-center gap-3 border-b border-outline pb-2.5">
              <h2 className="text-[10px] tracking-[0.28em] text-muted">Developer Stats</h2>
              <span className="h-px flex-1 bg-outline-2" aria-hidden="true" />
              <span className="flex items-center gap-1.5 text-[10px] tracking-[0.22em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
                Active
              </span>
            </div>

            {/* Verified counters only */}
            <div className="mt-3 grid grid-cols-3 gap-2 border-b border-outline pb-3">
              <div className="rounded border border-outline bg-void/50 p-2.5">
                <div className="text-[9px] text-dim">01 // PROJ</div>
                <div className="mt-1 font-display-ax text-2xl text-accent">
                  <AnimatedCounter target={FEATURED_PROJECTS.length} />
                </div>
                <div className="text-[9px] tracking-wider text-muted">Featured</div>
              </div>
              <div className="rounded border border-outline bg-void/50 p-2.5">
                <div className="text-[9px] text-dim">02 // EXP</div>
                <div className="mt-1 font-display-ax text-2xl text-accent">
                  <AnimatedCounter target={EXPERIENCE_ITEMS.length} />
                </div>
                <div className="text-[9px] tracking-wider text-muted">Roles</div>
              </div>
              <div className="rounded border border-outline bg-void/50 p-2.5">
                <div className="text-[9px] text-dim">03 // IEEE</div>
                <div className="mt-1 font-display-ax text-2xl text-accent">
                  <AnimatedCounter target={RESEARCH_PAPERS.filter((r) => r.link).length} />
                </div>
                <div className="text-[9px] tracking-wider text-muted">Published</div>
              </div>
            </div>

            {/* Verified profile rows */}
            <dl className="mt-3 space-y-1.5 text-[10px] tracking-[0.14em]">
              <div className="flex justify-between gap-3">
                <dt className="text-dim">Academic Level</dt>
                <dd className="text-right text-accent">{PROFILE.stats.academicLevel}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-dim">Institution</dt>
                <dd className="text-right text-accent">{PROFILE.stats.institution}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-dim">Research Domain</dt>
                <dd className="text-right text-accent">{PROFILE.stats.researchDomain}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-dim">Dev Focus</dt>
                <dd className="text-right text-accent">{PROFILE.stats.developmentFocus}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-dim">Current Role</dt>
                <dd className="text-right text-accent">{PROFILE.stats.currentRole}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-dim">Interest</dt>
                <dd className="text-right text-accent">{PROFILE.stats.researchInterest}</dd>
              </div>
            </dl>
          </aside>
        </motion.div>
      </div>

      {/* Bottom technical ticker */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 overflow-hidden border-t border-outline bg-void/80 py-2.5">
        <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-micro uppercase tracking-[0.24em]">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex items-center gap-10 pr-10" aria-hidden={dup === 1}>
              {tickerItems.map((item) => (
                <li key={`${dup}-${item.tag}`} className="flex items-center gap-3">
                  <span className="text-dim">{item.tag}:</span>
                  <span className="text-accent">{item.value}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};
