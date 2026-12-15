import React, { useEffect, useState } from "react";
import { Moon, Settings, Sun, X } from "lucide-react";
import { AUDIO_TRACKS, BRAND_SWATCHES, PerfTier, useSystemConfig } from "@/hooks/useSystemConfig";

export const SystemPanel: React.FC = () => {
  const {
    themeMode,
    setThemeMode,
    brand,
    setBrand,
    perfTier,
    setPerfTier,
    audioEnabled,
    setAudioEnabled,
    audioTrack,
    setAudioTrack,
    settingsOpen,
    setSettingsOpen,
  } = useSystemConfig();

  const [localTime, setLocalTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      setLocalTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && settingsOpen) setSettingsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settingsOpen, setSettingsOpen]);

  return (
    <>
      {/* Scrim */}
      {settingsOpen && (
        <div
          onClick={() => setSettingsOpen(false)}
          className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px]"
          aria-hidden="true"
        />
      )}

      {/* Right-edge gear tab (desktop) */}
      <button
        type="button"
        onClick={() => setSettingsOpen((prev) => !prev)}
        data-cursor="hover"
        aria-label="Open system configuration panel"
        aria-expanded={settingsOpen}
        className="fixed right-0 top-1/2 z-[94] hidden -translate-y-1/2 items-center justify-center rounded-l-md border border-r-0 border-outline-2 bg-charcoal/95 p-2.5 text-muted shadow-sm backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent lg:flex"
      >
        <Settings className={`h-4 w-4 transition-transform duration-500 ${settingsOpen ? "rotate-90 text-accent" : ""}`} />
      </button>

      {/* Configuration Flyout / Mobile Bottom Sheet */}
      <aside
        role="dialog"
        aria-label="System Configuration"
        aria-hidden={!settingsOpen}
        className={`fixed z-[95] overflow-y-auto border border-outline-2 bg-charcoal p-5 shadow-2xl transition-all duration-300 ${
          settingsOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        } bottom-0 left-0 right-0 max-h-[82vh] rounded-t-xl lg:bottom-auto lg:left-auto lg:right-12 lg:top-1/2 lg:w-[330px] lg:max-h-[80vh] lg:-translate-y-1/2 lg:rounded-lg`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-outline pb-4">
          <div>
            <h2 className="font-display text-lg font-bold tracking-tight text-accent">
              System
            </h2>
            <p className="mt-0.5 font-mono text-micro uppercase tracking-[0.2em] text-dim">
              Global Configuration
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 items-center justify-center rounded border border-outline-2 bg-surface px-2.5 font-mono text-micro tracking-widest text-muted">
              SET
            </span>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              aria-label="Close system configuration"
              className="flex h-8 w-8 items-center justify-center rounded border border-outline-2 text-muted transition-colors hover:border-accent hover:text-accent lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* [01] Core Theme */}
        <section className="border-b border-outline py-4">
          <div className="mb-3 flex items-center justify-between font-mono text-micro uppercase tracking-[0.2em]">
            <span className="text-accent">
              <span className="mr-2 text-dim">[01]</span>Core Theme
            </span>
            <span className="text-dim">{themeMode.toUpperCase()} · V_2.0</span>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-1.5 rounded border border-outline-2 bg-surface p-1" role="radiogroup" aria-label="Appearance mode">
            <button
              type="button"
              role="radio"
              aria-checked={themeMode === "light"}
              onClick={() => setThemeMode("light")}
              data-cursor="hover"
              className={`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-micro uppercase tracking-widest transition-colors ${
                themeMode === "light"
                  ? "bg-accent text-void font-semibold"
                  : "text-muted hover:text-accent"
              }`}
            >
              <Sun className="h-3 w-3" />
              <span>Light</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={themeMode === "dark"}
              onClick={() => setThemeMode("dark")}
              data-cursor="hover"
              className={`flex items-center justify-center gap-1.5 rounded py-1.5 font-mono text-micro uppercase tracking-widest transition-colors ${
                themeMode === "dark"
                  ? "bg-accent text-void font-semibold"
                  : "text-muted hover:text-accent"
              }`}
            >
              <Moon className="h-3 w-3" />
              <span>Dark</span>
            </button>
          </div>

          <div className="grid grid-cols-6 gap-2" role="radiogroup" aria-label="Accent color">
            {BRAND_SWATCHES.map((swatch) => {
              const active = brand === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={swatch.label}
                  title={swatch.label}
                  onClick={() => setBrand(swatch.id)}
                  data-cursor="hover"
                  className={`flex h-9 items-center justify-center rounded border transition-all ${
                    active
                      ? "border-accent bg-surface scale-105"
                      : "border-outline-2 bg-void/50 hover:border-accent/40"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: themeMode === "light" ? swatch.hexLight : swatch.hexDark }}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* [02] Audio Engine */}
        <section className="border-b border-outline py-4">
          <div className="mb-3 flex items-center justify-between font-mono text-micro uppercase tracking-[0.2em]">
            <span className="text-accent">
              <span className="mr-2 text-dim">[02]</span>Audio Engine
            </span>
            <span className={audioEnabled ? "text-accent" : "text-dim"}>
              {audioEnabled ? "ON" : "OFF"}
            </span>
          </div>

          <div className="space-y-2" role="radiogroup" aria-label="Audio Engine">
            <button
              type="button"
              role="radio"
              aria-checked={!audioEnabled}
              onClick={() => setAudioEnabled(false)}
              data-cursor="hover"
              className={`flex w-full items-center justify-between rounded border px-3 py-2.5 text-left transition-colors ${
                !audioEnabled
                  ? "border-accent/60 bg-surface text-accent"
                  : "border-outline-2 bg-void/40 text-muted hover:border-outline-2/80 hover:text-accent"
              }`}
            >
              <div>
                <div className="font-mono text-xs font-medium">Default</div>
                <div className="font-mono text-micro text-dim">Silent</div>
              </div>
              <span className="font-mono text-micro uppercase tracking-widest">
                {!audioEnabled ? "Active" : "Select"}
              </span>
            </button>

            {AUDIO_TRACKS.map((track) => {
              const active = audioEnabled && audioTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setAudioTrack(track.id)}
                  data-cursor="hover"
                  className={`flex w-full items-center justify-between rounded border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? "border-accent/60 bg-surface text-accent"
                      : "border-outline-2 bg-void/40 text-muted hover:border-outline-2/80 hover:text-accent"
                  }`}
                >
                  <div>
                    <div className="font-mono text-xs font-medium">{track.title}</div>
                    <div className="font-mono text-micro text-dim">{track.subtitle}</div>
                  </div>
                  <div className="flex items-end gap-1 h-3.5" aria-hidden="true">
                    <span
                      className={`w-0.5 bg-current transition-all ${
                        active ? "h-3 animate-pulse" : "h-1 opacity-40"
                      }`}
                    />
                    <span
                      className={`w-0.5 bg-current transition-all ${
                        active ? "h-2 animate-pulse" : "h-1.5 opacity-40"
                      }`}
                    />
                    <span
                      className={`w-0.5 bg-current transition-all ${
                        active ? "h-3.5 animate-pulse" : "h-1 opacity-40"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* [03] Performance Tier */}
        <section className="border-b border-outline py-4">
          <div className="mb-3 flex items-center justify-between font-mono text-micro uppercase tracking-[0.2em]">
            <span className="text-accent">
              <span className="mr-2 text-dim">[03]</span>Performance Tier
            </span>
            <span className="text-dim">SYS</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded border border-outline-2 bg-surface p-1" role="radiogroup" aria-label="Performance Tier">
            {(["high", "medium", "saver"] as PerfTier[]).map((tier) => {
              const active = perfTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setPerfTier(tier)}
                  data-cursor="hover"
                  className={`rounded py-1.5 font-mono text-micro uppercase tracking-widest transition-colors ${
                    active
                      ? "bg-accent text-void font-semibold"
                      : "text-muted hover:text-accent"
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </section>

        {/* System Status */}
        <section className="pt-4 font-mono text-micro uppercase tracking-[0.18em]">
          <div className="mb-2.5 flex items-center justify-between text-accent">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
              Portfolio Active
            </span>
            <span className="text-dim">ONLINE</span>
          </div>
          <div className="space-y-1.5 text-muted">
            <div className="flex justify-between">
              <span className="text-dim">Rendering</span>
              <span>{perfTier.toUpperCase()} TIER</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dim">Local Time</span>
              <span className="tabular-nums">{localTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dim">System</span>
              <span>REACT · VITE · TS</span>
            </div>
          </div>
        </section>
      </aside>
    </>
  );
};
