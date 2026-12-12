import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Github, Globe, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";
import { ScrambleText } from "@/components/chrome/ScrambleText";

export const NavDock: React.FC = () => {
  const {
    activeSection,
    navOpen,
    setNavOpen,
    scrollToSection,
    audioEnabled,
    toggleAudio,
    perfTier,
    reducedMotion,
    themeMode,
  } = useSystemConfig();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection) || NAV_ITEMS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const accent =
        getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() ||
        (themeMode === "light" ? "#111418" : "#fdffff");

      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = audioEnabled ? 0.92 : 0.45;
      ctx.beginPath();

      const amp = audioEnabled ? 11 : 3;
      const speed = audioEnabled ? 0.1 : 0.03;

      for (let x = 0; x <= w; x += 2) {
        const norm = x / w;
        const envelope = Math.sin(norm * Math.PI);
        const y = h / 2 + Math.sin(norm * 10 + phase) * amp * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (perfTier !== "saver" && !reducedMotion) {
        phase += speed;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [audioEnabled, perfTier, reducedMotion, themeMode]);

  return (
    <>
      {/* Audio waveform toggle sitting to the left of the dock */}
      <button
        type="button"
        onClick={toggleAudio}
        data-cursor="hover"
        aria-label={audioEnabled ? "Mute ambient audio" : "Play ambient audio"}
        aria-pressed={audioEnabled}
        title={audioEnabled ? "Audio Engine: ON (Click to Mute)" : "Audio Engine: OFF (Click to Play)"}
        className="fixed bottom-8 right-[21rem] z-[70] hidden items-center gap-2 rounded-md border border-outline-2 bg-charcoal/90 px-2.5 py-1 shadow-sm backdrop-blur-md transition-colors hover:border-accent/50 lg:flex"
      >
        <canvas ref={canvasRef} width={56} height={28} aria-hidden="true" />
        <span className="font-mono text-micro uppercase tracking-[0.2em] text-muted">
          {audioEnabled ? "SND_ON" : "SND_OFF"}
        </span>
      </button>

      {/* Navigation dock: top-right dropdown on mobile (unobstructed bottom), bottom-right floating dock on desktop */}
      <nav
        aria-label="Main navigation"
        className="fixed right-4 top-16 z-[80] w-[calc(100vw-2rem)] max-w-[290px] sm:right-10 sm:top-20 lg:bottom-8 lg:top-auto lg:max-w-[300px]"
      >
        {/* Expandable directory panel */}
        <div
          className={`overflow-hidden rounded-lg border border-outline-2 bg-charcoal/95 shadow-xl backdrop-blur-xl transition-all duration-300 lg:mb-2 ${
            navOpen
              ? "pointer-events-auto max-h-[75vh] translate-y-0 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 opacity-0 border-transparent lg:translate-y-3"
          }`}
        >
          <div className="p-4">
            <div className="flex items-center justify-between border-b border-outline pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-accent">Menu</h3>
                <p className="font-mono text-micro uppercase tracking-[0.2em] text-dim">
                  Navigation
                </p>
              </div>
              <span className="rounded border border-outline-2 bg-surface px-2 py-1 font-mono text-micro tracking-widest text-muted">
                DIR
              </span>
            </div>

            {/* Social quick links */}
            <div className="my-3 grid grid-cols-4 gap-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                data-cursor="hover"
                className="flex h-9 items-center justify-center rounded border border-outline-2 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                data-cursor="hover"
                className="flex h-9 items-center justify-center rounded border border-outline-2 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                title="Email"
                data-cursor="hover"
                className="flex h-9 items-center justify-center rounded border border-outline-2 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.legacyPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Previous Portfolio"
                title="Previous Portfolio"
                data-cursor="hover"
                className="flex h-9 items-center justify-center rounded border border-outline-2 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>

            {/* Quick jump to Featured Projects */}
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              data-cursor="hover"
              className="mb-3 flex w-full items-center justify-between rounded border border-outline-2 bg-surface px-3 py-2 font-mono text-micro uppercase tracking-[0.22em] text-accent transition-colors hover:border-accent"
            >
              <span>
                <ScrambleText text="AI & Systems Lab" />
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {/* Section list */}
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isCurrent = item.id === activeSection;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      data-cursor="hover"
                      className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                        isCurrent
                          ? "bg-accent text-void font-semibold"
                          : "text-muted hover:bg-surface hover:text-accent"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className={isCurrent ? "text-void/70" : "text-dim"}>
                          [{item.index}]
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-void" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Collapsed pill trigger (desktop only; mobile uses top-right Menu button) */}
        <button
          type="button"
          onClick={() => setNavOpen((prev) => !prev)}
          aria-expanded={navOpen}
          aria-label="Toggle navigation directory"
          data-cursor="hover"
          className="hidden w-full items-center justify-between rounded-lg border border-outline-2 bg-charcoal/95 px-4 py-3 shadow-lg backdrop-blur-xl transition-colors hover:border-accent/60 lg:flex"
        >
          <span className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span className="text-muted">[{currentNav.index}]</span>
            <span>
              <ScrambleText text={currentNav.label} />
            </span>
          </span>
          <span
            className={`grid grid-cols-2 gap-1 transition-transform duration-300 ${
              navOpen ? "rotate-45" : ""
            }`}
            aria-hidden="true"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        </button>
      </nav>
    </>
  );
};
