import React, { useEffect, useState } from "react";
import { Command, Settings } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";
import { PullChainSwitch } from "./PullChainSwitch";

export const ViewportFrame: React.FC = () => {
  const {
    activeSection,
    scrollProgress,
    setSettingsOpen,
    setNavOpen,
    setCommandOpen,
    navOpen,
    scrollToSection,
  } = useSystemConfig();
  const [timeStr, setTimeStr] = useState("--:--:--");
  const [scrolled, setScrolled] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection) || NAV_ITEMS[0];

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      {/* Full-width responsive Title Bar with scroll-reactive frosted glass */}
      <header
        className={`pointer-events-auto relative flex w-full items-center justify-between gap-2 px-4 py-3 transition-all duration-300 sm:px-10 sm:py-3.5 ${
          scrolled
            ? "titlebar-frosted"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Top-left: Personal identity + Portfolio / 2026 */}
        <div
          className="flex min-w-0 items-center gap-2.5 sm:gap-3.5"
          data-cursor="hover"
        >
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="truncate text-left font-display-ax text-lg tracking-wider text-accent transition-opacity hover:opacity-80 sm:text-xl"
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

        {/* Top-center: Live Local Time + Active Section Badge on Scroll */}
        <div className="hidden items-center gap-2.5 rounded-full border border-outline bg-charcoal/85 px-3.5 py-1.5 font-mono text-micro uppercase tracking-[0.2em] text-muted shadow-sm backdrop-blur-md md:flex">
          <span>{PROFILE.location}</span>
          <span className="text-dim">·</span>
          <span className="tabular-nums text-accent">{timeStr}</span>
          {scrolled && (
            <>
              <span className="text-dim">|</span>
              <span className="text-accent font-semibold">
                [{currentNav.index}] {currentNav.label}
              </span>
            </>
          )}
        </div>

        {/* Top-right: Command Palette (⌘K) + Mobile System/Menu + Hanging Pull-Chain */}
        <div className="relative flex flex-none items-center gap-2 sm:gap-3">
          {/* Command Palette trigger */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            data-cursor="hover"
            aria-label="Open command palette"
            title="Quick Command Menu (Ctrl+K)"
            className="flex h-9 items-center gap-1.5 rounded-full border border-outline-2 bg-charcoal/90 px-2.5 font-mono text-micro uppercase tracking-[0.18em] text-muted shadow-sm backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:px-3"
          >
            <Command className="h-3.5 w-3.5 text-accent" />
            <span className="hidden sm:inline">K</span>
          </button>

          {/* Mobile System & Menu controls */}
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

          {/* Tactile Pull-Chain hanging from top-right edge */}
          <div className="relative h-9 w-9">
            <div className="absolute right-0 top-0 z-30">
              <PullChainSwitch />
            </div>
          </div>
        </div>
      </header>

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
