import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";
import { ScrambleText } from "./ScrambleText";

export const ViewportFrame: React.FC = () => {
  const {
    themeMode,
    toggleThemeMode,
    scrollProgress,
    setSettingsOpen,
    setNavOpen,
    navOpen,
    scrollToSection,
  } = useSystemConfig();
  const [timeStr, setTimeStr] = useState("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      {/* Top-left: Personal identity + Portfolio / 2026 */}
      <div
        className="identity-block pointer-events-auto absolute left-5 top-5 rounded-md bg-void/70 px-2.5 py-1.5 backdrop-blur-md sm:left-10 sm:top-7"
        data-cursor="hover"
      >
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="text-right font-display-ax text-lg tracking-wider text-accent transition-opacity hover:opacity-80 sm:text-xl"
        >
          {PROFILE.shortName}
        </button>
        <div className="flex items-center gap-3">
          <span className="identity-divider" aria-hidden="true" />
          <p className="font-mono text-micro uppercase leading-tight tracking-[0.25em] text-muted">
            Portfolio
            <br />
            <span className="text-accent">{PROFILE.year}</span>
          </p>
        </div>
      </div>

      {/* Top-right: Light/Dark Theme Toggle (all screens) + compact System/Menu (mobile/tablet) */}
      <div className="pointer-events-auto absolute right-5 top-5 flex items-center gap-3 sm:right-10 sm:top-7">
        <button
          type="button"
          onClick={toggleThemeMode}
          data-cursor="hover"
          aria-label={themeMode === "light" ? "Switch to dark theme" : "Switch to light theme"}
          title={themeMode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          className="flex items-center gap-2 rounded-full border border-outline-2 bg-charcoal/90 px-3.5 py-1.5 font-mono text-micro uppercase tracking-[0.22em] text-accent shadow-sm backdrop-blur-md transition-all hover:border-accent"
        >
          {themeMode === "light" ? (
            <>
              <Moon className="h-3.5 w-3.5 text-accent" />
              <span>Dark</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5 text-accent" />
              <span>Light</span>
            </>
          )}
        </button>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setNavOpen(false);
              setSettingsOpen((prev) => !prev);
            }}
            data-cursor="hover"
            aria-label="Open system configuration"
            className="hidden items-center gap-2 rounded-full border border-outline-2 bg-charcoal/90 px-3 py-1.5 font-mono text-micro uppercase tracking-[0.25em] text-muted backdrop-blur-md transition-colors hover:text-accent sm:flex"
          >
            <span className="inline-block h-1.5 w-1.5 animate-pulse-slow bg-accent" />
            <span>System</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSettingsOpen(false);
              setNavOpen((prev) => !prev);
            }}
            data-cursor="hover"
            aria-label="Toggle navigation menu"
            aria-expanded={navOpen}
            className="flex items-center gap-2.5 rounded-full border border-outline-2 bg-charcoal/90 px-3 py-1.5 font-mono text-micro uppercase tracking-[0.25em] text-accent backdrop-blur-md"
          >
            <span className="hidden sm:inline">{navOpen ? "Close" : "Menu"}</span>
            <span className="flex h-3.5 w-5 flex-col justify-center gap-[4px]">
              <span
                className={`block h-px w-full bg-accent transition-transform duration-300 ${
                  navOpen ? "translate-y-[2.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-accent transition-transform duration-300 ${
                  navOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom-left: standing contact & live local clock */}
      <div className="pointer-events-auto absolute bottom-5 left-5 hidden flex-wrap items-end gap-x-8 gap-y-2 rounded-md border border-outline bg-charcoal/85 px-3.5 py-2 shadow-sm backdrop-blur-md sm:bottom-8 sm:left-10 lg:flex">
        <div className="min-w-0">
          <p className="font-mono text-micro uppercase tracking-[0.28em] text-dim">
            Wanna Say Hello?
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor="hover"
            className="link-wipe mt-1 block font-mono text-xs text-accent"
          >
            <ScrambleText text={PROFILE.email} />
          </a>
        </div>

        <div className="min-w-0">
          <p className="font-mono text-micro uppercase tracking-[0.28em] text-dim">
            Local Time
          </p>
          <p className="mt-1 font-mono text-xs text-accent">
            <span className="mr-2 text-muted">{PROFILE.location}</span>
            <span className="tabular-nums">{timeStr}</span>
          </p>
        </div>
      </div>

      {/* Right-edge scroll progress rail */}
      <div
        className="absolute right-0 top-0 hidden h-full w-px bg-outline lg:block"
        aria-hidden="true"
      >
        <div
          className="h-full w-full origin-top bg-accent transition-transform duration-75"
          style={{ transform: `scaleY(${scrollProgress})` }}
        />
      </div>
    </div>
  );
};
