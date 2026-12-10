import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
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
  const { scrollToSection, perfTier, reducedMotion, themeMode } = useSystemConfig();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const auraCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (perfTier === "saver" || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setMouseOffset({ x, y });
  };

  // Interactive neural particle aura behind the standing figure
  useEffect(() => {
    const canvas = auraCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (perfTier === "saver" || reducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let rafId = 0;
    const count = perfTier === "high" ? 36 : 18;
    const particles = Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2,
      radiusX: 90 + (i % 5) * 28,
      radiusY: 140 + (i % 4) * 36,
      speed: (i % 2 === 0 ? 1 : -1) * (0.002 + (i % 5) * 0.0008),
      size: 1.2 + (i % 3) * 0.7,
      alpha: 0.16 + (i % 4) * 0.1,
    }));

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const accent =
        getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() ||
        (themeMode === "light" ? "#111418" : "#fdffff");

      const cx = w / 2 + mouseOffset.x * 0.5;
      const cy = h / 2 + mouseOffset.y * 0.4;

      // Subtle orbital rings behind the standing figure
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.08;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 130, 210, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = 0.05;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 175, 255, 0.15, 0, Math.PI * 2);
      ctx.stroke();

      // Floating particles
      particles.forEach((p) => {
        p.angle += p.speed;
        const px = cx + Math.cos(p.angle) * p.radiusX;
        const py = cy + Math.sin(p.angle) * p.radiusY;
        ctx.fillStyle = accent;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, [perfTier, reducedMotion, themeMode, mouseOffset.x, mouseOffset.y]);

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
      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-14">
        {/* Left: Expressive Typography + Intro + Actions */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 xl:col-span-7"
        >
          {/* Availability pill */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded border border-outline-2 bg-charcoal/80 px-3 py-1.5 font-mono text-micro uppercase tracking-[0.25em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
            <span>{PROFILE.title}</span>
          </div>

          <h1
            id="home-title"
            className="font-display-ax text-[clamp(2.8rem,5.8vw,5.8rem)] leading-[0.84] tracking-tight"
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
            <span>[ {PROFILE.heroTags.join(" · ")} ]</span>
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

        {/* Right: Borderless Animated Standing Formal Figure + Developer Stats HUD */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-5 lg:col-span-6 xl:col-span-5"
        >
          {/* Borderless Standing Visual Stage */}
          <div className="relative flex w-full items-center justify-center py-2">
            {/* Animated Particle & Orbital Aura Canvas */}
            <canvas
              ref={auraCanvasRef}
              width={440}
              height={520}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 m-auto h-full w-full max-w-[440px]"
            />

            {/* Floating / Breathing Full-Body Standing Portrait (No Box!) */}
            <motion.div
              animate={
                perfTier !== "saver" && !reducedMotion
                  ? { y: [0, -8, 0] }
                  : undefined
              }
              transition={
                perfTier !== "saver" && !reducedMotion
                  ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                  : undefined
              }
              style={{
                transform:
                  perfTier === "high" && !reducedMotion
                    ? `translate3d(${mouseOffset.x * 0.45}px, ${mouseOffset.y * 0.35}px, 0)`
                    : undefined,
                transition: "transform 0.25s ease-out",
              }}
              className="relative z-10 flex flex-col items-center"
            >
              <img
                src={standingImg}
                alt="Rangesh Pandian P. T. — Full Stack Developer and AI/ML Researcher"
                className="h-[380px] w-auto select-none object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_22px_42px_rgba(255,255,255,0.08)] sm:h-[440px] lg:h-[480px]"
                draggable={false}
              />
              {/* Ground shadow ellipse */}
              <div
                className="mt-1 h-3 w-44 rounded-full bg-accent/15 blur-md"
                aria-hidden="true"
              />
            </motion.div>
          </div>

          {/* Developer Statistics HUD */}
          <aside
            aria-label="Developer Statistics"
            className="relative w-full rounded-md border border-outline bg-charcoal/90 p-4 font-mono uppercase shadow-sm backdrop-blur-md"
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
