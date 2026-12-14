import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Mail } from "lucide-react";
import standingImg from "@/assets/rangesh-standing.png";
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
  const sectionRef = useRef<HTMLElement>(null);

  const rawPX = useMotionValue(0);
  const rawPY = useMotionValue(0);
  const springPX = useSpring(rawPX, { stiffness: 150, damping: 14, mass: 0.65 });
  const springPY = useSpring(rawPY, { stiffness: 150, damping: 14, mass: 0.65 });
  const tiltY = useTransform(springPX, [-60, 60], [-9, 9]);
  const tiltX = useTransform(springPY, [-38, 38], [7, -7]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const portraitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (perfTier === "saver" || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    // Pronounced bounded movement within its hero space (±60px horizontal, ±38px vertical)
    rawPX.set(nx * -120);
    rawPY.set(ny * -76);
  };

  const handlePortraitLeave = () => {
    rawPX.set(0);
    rawPY.set(0);
  };

  const tickerItems = [
    { tag: "Availability", value: "Open for Research & Dev" },
    { tag: "Academic_ID", value: "3rd Year B.Tech CSE · SRMIST" },
    { tag: "Current_Role", value: "AI Research Intern · HTIC" },
    { tag: "Core_Focus", value: "AI / ML · Full Stack · CUDA" },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="home-title"
      className="relative isolate flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden pb-16 pt-24 sm:pt-28"
    >
      {/* Subtle atmospheric radial backlight behind the standing figure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-[14%] z-[1] h-[520px] w-[520px] rounded-full opacity-50 blur-[110px] dark:opacity-35"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 22%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Main hero stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 px-5 sm:px-10 lg:grid-cols-12 lg:px-14">
        {/* Left / Foreground: Expressive Typography + Intro + Actions */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 lg:col-span-7 lg:pb-14"
        >
          {/* Availability pill */}
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-outline-2 bg-charcoal/85 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted shadow-sm backdrop-blur-md sm:mb-5 sm:gap-2.5 sm:px-3.5 sm:text-micro sm:tracking-[0.25em]">
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent animate-pulse-slow" />
            <span className="truncate">{PROFILE.title}</span>
          </div>

          <h1
            id="home-title"
            className="font-display-ax text-[clamp(2.45rem,6.5vw,6.8rem)] leading-[0.85] tracking-tight"
          >
            <span className="block font-bold text-accent">
              {PROFILE.headlineTop}
            </span>
            <span className="title-outline mt-2 block font-medium">
              {PROFILE.headlineBottom}
            </span>
          </h1>

          {/* Technical tags between hairline rules */}
          <div className="mt-5 flex max-w-xl flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:mt-6 sm:flex-nowrap sm:gap-3 sm:text-[11px] sm:tracking-[0.22em]">
            <span className="hidden h-px w-8 flex-none bg-outline-2 sm:inline-block" aria-hidden="true" />
            <span>[ {PROFILE.heroTags.join(" · ")} ]</span>
            <span className="hidden h-px flex-1 bg-outline sm:inline-block" aria-hidden="true" />
          </div>

          {/* Supporting intro */}
          <p className="mt-5 max-w-xl border-l-2 border-outline-2 pl-4 font-body text-sm leading-relaxed text-accent/80 sm:text-base">
            {PROFILE.heroIntro}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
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
              className="inline-flex items-center gap-2.5 rounded border border-outline-2 bg-charcoal/85 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-accent backdrop-blur-md transition-colors hover:border-accent"
            >
              <Mail className="h-3.5 w-3.5 text-muted" />
              <span>
                <ScrambleText text="Get In Touch" />
              </span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded border border-outline-2 bg-charcoal/85 px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-muted backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>
                <ScrambleText text="Resume" />
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Right: Seamlessly Blended Head-to-Hip Formal Portrait */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handlePortraitMove}
          onMouseLeave={handlePortraitLeave}
          style={
            perfTier !== "saver" && !reducedMotion
              ? { y: portraitScrollY, opacity: portraitOpacity, perspective: 900 }
              : undefined
          }
          className="relative z-10 flex items-end justify-center self-end lg:col-span-5 lg:justify-end"
        >
          <motion.div
            style={{
              x: perfTier !== "saver" && !reducedMotion ? springPX : 0,
              y: perfTier !== "saver" && !reducedMotion ? springPY : 0,
              rotateX: perfTier !== "saver" && !reducedMotion ? tiltX : 0,
              rotateY: perfTier !== "saver" && !reducedMotion ? tiltY : 0,
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 66%, rgba(0,0,0,0.82) 82%, rgba(0,0,0,0) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 66%, rgba(0,0,0,0.82) 82%, rgba(0,0,0,0) 100%)",
            }}
            data-cursor="hover"
            className="relative flex w-full justify-center lg:justify-end"
          >
            <img
              src={standingImg}
              alt="Rangesh Pandian P. T. — Full Stack Developer and AI/ML Researcher"
              draggable={false}
              className="h-auto w-full max-w-[330px] select-none object-contain object-bottom contrast-[1.04] grayscale-[14%] transition-all duration-700 hover:grayscale-0 sm:h-[520px] sm:w-auto sm:max-w-none lg:h-[600px] xl:h-[660px]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom HUD Strip: Compact Developer Stats + Scroll Prompt */}
      <div className="relative z-20 mx-auto mt-6 w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <aside
          aria-label="Developer Statistics"
          className="relative rounded-md border border-outline bg-charcoal/85 p-4 font-mono uppercase shadow-sm backdrop-blur-md"
        >
          <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-accent/40" aria-hidden="true" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent/40" aria-hidden="true" />

          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12">
            {/* Verified counters */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-4">
              <div className="rounded border border-outline bg-void/60 px-3 py-2">
                <div className="text-[9px] text-dim">01 // PROJ</div>
                <div className="mt-0.5 font-display-ax text-2xl text-accent">
                  <AnimatedCounter target={FEATURED_PROJECTS.length} />
                </div>
                <div className="text-[9px] tracking-wider text-muted">Featured</div>
              </div>
              <div className="rounded border border-outline bg-void/60 px-3 py-2">
                <div className="text-[9px] text-dim">02 // EXP</div>
                <div className="mt-0.5 font-display-ax text-2xl text-accent">
                  <AnimatedCounter target={EXPERIENCE_ITEMS.length} />
                </div>
                <div className="text-[9px] tracking-wider text-muted">Roles</div>
              </div>
              <div className="rounded border border-outline bg-void/60 px-3 py-2">
                <div className="text-[9px] text-dim">03 // IEEE</div>
                <div className="mt-0.5 font-display-ax text-2xl text-accent">
                  <AnimatedCounter target={RESEARCH_PAPERS.filter((r) => r.link).length} />
                </div>
                <div className="text-[9px] tracking-wider text-muted">Published</div>
              </div>
            </div>

            {/* Verified profile metadata */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-[10px] tracking-[0.14em] sm:grid-cols-3 lg:col-span-7">
              <div>
                <dt className="text-dim">Academic Level</dt>
                <dd className="mt-0.5 text-accent">{PROFILE.stats.academicLevel}</dd>
              </div>
              <div>
                <dt className="text-dim">Institution</dt>
                <dd className="mt-0.5 text-accent">{PROFILE.stats.institution}</dd>
              </div>
              <div>
                <dt className="text-dim">Current Role</dt>
                <dd className="mt-0.5 text-accent">{PROFILE.stats.currentRole}</dd>
              </div>
              <div>
                <dt className="text-dim">Research Domain</dt>
                <dd className="mt-0.5 text-accent">{PROFILE.stats.researchDomain}</dd>
              </div>
              <div>
                <dt className="text-dim">Dev Focus</dt>
                <dd className="mt-0.5 text-accent">{PROFILE.stats.developmentFocus}</dd>
              </div>
              <div>
                <dt className="text-dim">Interest</dt>
                <dd className="mt-0.5 text-accent">{PROFILE.stats.researchInterest}</dd>
              </div>
            </dl>

            {/* Scroll indicator */}
            <div className="hidden justify-end lg:col-span-1 lg:flex">
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                data-cursor="hover"
                aria-label="Scroll to About section"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-2 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowDown className="h-4 w-4 animate-bounce" />
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom technical ticker */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 overflow-hidden border-t border-outline bg-void/85 py-2">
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
