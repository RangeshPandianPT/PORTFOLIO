import React, { useCallback, useRef, useState } from "react";
import { useSystemConfig } from "@/hooks/useSystemConfig";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/#";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({ text, className = "" }) => {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);
  const { perfTier, reducedMotion } = useSystemConfig();

  const trigger = useCallback(() => {
    if (perfTier === "saver" || reducedMotion) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let iteration = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iteration += 1 / 2;
      if (iteration >= text.length) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 22);
  }, [text, perfTier, reducedMotion]);

  return (
    <span onMouseEnter={trigger} className={className}>
      {display}
    </span>
  );
};
