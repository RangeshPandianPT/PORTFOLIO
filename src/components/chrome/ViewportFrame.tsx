import React, { useEffect, useState } from "react";
import { Moon, Settings, Sun } from "lucide-react";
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
      {/* Top Bar: single flex row so left identity and right controls never collide on mobile */}
      <header className="flex w-full items-center justify-between gap-2 px-4 pt-3.5 sm:px-10 sm:pt-7">
        {/* Top-left: Personal identity + Portfolio / 2026 */}
        <div
          className="pointer-events-auto flex min-w-0 items-center gap-2.5 rounded-md bg-void/75 px-2.5 py-1.5 backdrop-blur-md sm:gap-3.5"
          data-cursor="hover"
        >
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="truncate text-left font-display-ax text-base tracking-wider text-accent transition-opacity hover:opacity-80 sm:text-xl"
          >
            {PROFILE.shortName}
          </button>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="identity-divider" aria-hidden="true" />
            <p className="font-mono text-micro uppercase leading-tight tracking-[0.25em] text-muted">
              Portfolio
              <br />
              <span className="text-accent">{PROFILE.year}</span>
            </p>
          </div>
          <span className="rounded border border-outline bg-charcoal/80 px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-muted sm:hidden">
            {PROFILE.year}
          </span>
        </div>

        {/* Top-right: Light/Dark Theme Toggle + mobile System/Menu */}
        <div className="pointer-events-auto flex flex-none items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleThemeMode}
            data-cursor="hover"
            aria-label={themeMode === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={themeMode === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
            className="flex h-9 items-center gap-1.5 rounded-full border border-outline-2 bg-charcoal/90 px-3 font-mono text-micro uppercase tracking-[0.18em] text-accent shadow-sm backdrop-blur-md transition-all hover:border-accent sm:px-3.5 sm:tracking-[0.22em]"
          >
            {themeMode === "light" ? (
              <>
                <Moon className="h-3.5 w-3.5 text-accent" />
                <span className="hidden min-[380px]:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-accent" />
                <span className="hidden min-[380px]:inline">Light</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => {
                setNavOpen(false);
                setSettingsOpen((prev) => !prev);
              }}
              data-cursor="hover"
              aria-label="Open system configuration"
              title="System Configuration"
              className="flex h-9 items-center gap-1.5 rounded-full border border-outline-2 bg-charcoal/90 px-2.5 font-mono text-micro uppercase tracking-[0.2em] text-muted shadow-sm backdrop-blur-md transition-colors hover:text-accent sm:px-3"
            >
              <Settings className="h-3.5 w-3.5 text-accent" />
              <span className="hidden sm:inline">System</span>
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
              className="flex h-9 items-center gap-2 rounded-full border border-outline-2 bg-charcoal/90 px-3 font-mono text-micro uppercase tracking-[0.2em] text-accent shadow-sm backdrop-blur-md"
            >
              <span className="hidden sm:inline">{navOpen ? "Close" : "Menu"}</span>
              <span className="flex h-3.5 w-4 flex-col justify-center gap-[4px]">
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
      </header>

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
