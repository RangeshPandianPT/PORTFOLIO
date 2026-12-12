import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const PullChainSwitch: React.FC = () => {
  const { themeMode, toggleThemeMode, reducedMotion } = useSystemConfig();
  const [snapping, setSnapping] = useState(false);
  const pulledRef = useRef(false);
  const draggingRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 300, damping: 14, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 420, damping: 18, mass: 0.65 });

  // Pendulum sway angle when brushed or pulled sideways
  const sway = useTransform(springX, [-45, 45], [-16, 16]);
  // Chain height stretches dynamically with pull
  const chainHeight = useTransform(springY, [0, 56], [24, 68]);

  const triggerSnapToggle = () => {
    setSnapping(true);
    toggleThemeMode();
    window.setTimeout(() => setSnapping(false), 260);
  };

  return (
    <div
      className="relative flex flex-col items-center select-none touch-none"
      title={themeMode === "light" ? "Pull or click for Dark Mode" : "Pull or click for Light Mode"}
    >
      {/* Top mount eyelet */}
      <div className="h-2 w-4 rounded-b-full border border-t-0 border-outline-2 bg-charcoal shadow-sm" />

      {/* Swinging chain + pull handle */}
      <motion.div
        style={{
          rotate: reducedMotion ? 0 : sway,
          transformOrigin: "top center",
        }}
        whileHover={reducedMotion ? undefined : { rotate: [0, -7, 6, -3, 0], transition: { duration: 0.7 } }}
        className="flex flex-col items-center"
      >
        {/* Dynamic beaded chain */}
        <motion.div
          style={{ height: chainHeight }}
          className="flex w-2 flex-col items-center justify-evenly overflow-hidden"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4].map((bead) => (
            <span
              key={bead}
              className="h-1 w-1 rounded-full bg-accent/65"
            />
          ))}
        </motion.div>

        {/* Draggable / Clickable Pull Handle */}
        <motion.button
          type="button"
          drag={!reducedMotion}
          dragConstraints={{ top: 0, bottom: 48, left: -24, right: 24 }}
          dragElastic={0.25}
          dragMomentum={false}
          onDragStart={() => {
            draggingRef.current = true;
            pulledRef.current = false;
          }}
          onDrag={() => {
            if (rawY.get() > 20 && !pulledRef.current) {
              pulledRef.current = true;
            }
          }}
          onDragEnd={() => {
            if (pulledRef.current) {
              triggerSnapToggle();
            }
            rawX.set(0);
            rawY.set(0);
            window.setTimeout(() => {
              draggingRef.current = false;
              pulledRef.current = false;
            }, 60);
          }}
          onClick={() => {
            if (!draggingRef.current) {
              triggerSnapToggle();
            }
          }}
          animate={snapping ? { scale: [1, 0.86, 1.1, 1] } : { scale: 1 }}
          transition={{ duration: 0.25 }}
          style={{ x: springX, y: springY }}
          data-cursor="hover"
          aria-label={themeMode === "light" ? "Pull chain to switch to dark mode" : "Pull chain to switch to light mode"}
          className="flex h-8 w-8 cursor-grab items-center justify-center rounded-full border border-outline-2 bg-charcoal/95 text-accent shadow-md backdrop-blur-md transition-colors hover:border-accent active:cursor-grabbing sm:h-9 sm:w-9"
        >
          {themeMode === "light" ? (
            <Moon className="h-3.5 w-3.5" />
          ) : (
            <Sun className="h-3.5 w-3.5" />
          )}
        </motion.button>
      </motion.div>
    </div>
  );
};
