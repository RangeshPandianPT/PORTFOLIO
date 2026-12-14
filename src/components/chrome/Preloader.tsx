import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const Preloader: React.FC = () => {
  const { entered, enterWorkspace, reducedMotion } = useSystemConfig();
  const [count, setCount] = useState(0);
  const [musicChoice, setMusicChoice] = useState(false);

  useEffect(() => {
    if (entered) return;
    if (reducedMotion) {
      setCount(100);
      return;
    }

    const interval = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        const step = prev < 70 ? Math.floor(Math.random() * 9) + 5 : Math.floor(Math.random() * 4) + 2;
        return Math.min(100, prev + step);
      });
    }, 30);

    return () => window.clearInterval(interval);
  }, [entered, reducedMotion]);

  const ready = count >= 100;

  useEffect(() => {
    if (entered) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        enterWorkspace(musicChoice);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [entered, enterWorkspace, musicChoice]);

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9998] flex flex-col justify-between bg-void px-5 py-6 sm:px-10 sm:py-10"
          role="dialog"
          aria-label="Portfolio initialization"
        >
          {/* Top status row */}
          <div className="flex items-start justify-between font-mono text-micro uppercase tracking-[0.25em] text-muted">
            <span className="animate-pulse-slow">
              {ready ? "ENGINE_READY" : "INITIALIZING_ENGINE"}
            </span>
            <span className="hidden sm:inline">{PROFILE.handle}</span>
          </div>

          {/* Center counter & progress rail */}
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="font-display-tall text-[22vw] leading-[0.8] text-accent sm:text-[15vw] md:text-[11vw]">
              <span>{count}</span>
              <span className="align-top text-[0.35em]">%</span>
            </div>

            <div className="h-px w-[62vw] max-w-xl overflow-hidden bg-outline-2">
              <div
                className="h-full bg-accent transition-[width] duration-150 ease-out"
                style={{ width: `${count}%` }}
              />
            </div>

            <div className="min-h-[54px] flex flex-col items-center justify-center gap-2">
              {ready ? (
                <>
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => enterWorkspace(musicChoice)}
                    data-cursor="hover"
                    className="group flex items-center gap-3 border border-accent/40 bg-charcoal px-6 py-2.5 font-mono text-micro uppercase tracking-[0.3em] text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-void"
                  >
                    <span>Enter Workspace</span>
                    <span className="inline-block h-1.5 w-1.5 bg-current" />
                  </motion.button>
                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-dim sm:inline">
                    [ Press Enter ]
                  </span>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => enterWorkspace(musicChoice)}
                  className="font-mono text-micro uppercase tracking-[0.25em] text-dim transition-colors hover:text-accent"
                >
                  Skip Initialization →
                </button>
              )}
            </div>
          </div>

          {/* Bottom row: pre-entry audio choice */}
          <div className="flex items-center justify-between font-mono text-micro uppercase tracking-[0.25em] text-muted">
            <div className="flex items-center gap-3">
              <span>Audio</span>
              <button
                type="button"
                onClick={() => setMusicChoice(true)}
                data-cursor="hover"
                className={`border px-2.5 py-1 transition-colors duration-300 ${
                  musicChoice
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-outline-2 text-muted hover:border-accent hover:text-accent"
                }`}
              >
                On
              </button>
              <button
                type="button"
                onClick={() => setMusicChoice(false)}
                data-cursor="hover"
                className={`border px-2.5 py-1 transition-colors duration-300 ${
                  !musicChoice
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-outline-2 text-muted hover:border-accent hover:text-accent"
                }`}
              >
                Off
              </button>
            </div>
            <span className="hidden sm:inline text-dim">
              {PROFILE.year} · WORKSPACE
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
