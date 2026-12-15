import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/profile";

export type ThemeMode = "light" | "dark";
export type BrandId = "white" | "cyan" | "emerald" | "amber" | "rose" | "violet";
export type PerfTier = "high" | "medium" | "saver";
export type AudioTrackId = "track-1" | "track-2" | "track-3" | "track-4";

export interface AudioTrack {
  id: AudioTrackId;
  title: string;
  subtitle: string;
  src: string;
}

export const AUDIO_TRACKS: AudioTrack[] = [
  { id: "track-1", title: "Midnight Lo-Fi", subtitle: "Chill / Study Beats", src: "/audio/track-1.mp3" },
  { id: "track-2", title: "Neural Drift", subtitle: "Deep Ambient Synth", src: "/audio/track-2.mp3" },
  { id: "track-3", title: "Neon Pulse", subtitle: "Electronic / Future Groove", src: "/audio/track-3.mp3" },
  { id: "track-4", title: "Orbital Horizon", subtitle: "Atmospheric Chillwave", src: "/audio/track-4.mp3" },
];

export interface BrandSwatch {
  id: BrandId;
  label: string;
  brand: string;
  light: string;
  ink: string;
  hexDark: string;
  hexLight: string;
}

export const BRAND_SWATCHES: BrandSwatch[] = [
  { id: "white", label: "Minimal Monochrome", brand: "rgb(253 255 255)", light: "rgb(253 255 255)", ink: "rgb(17 20 24)", hexDark: "#fdffff", hexLight: "#111418" },
  { id: "cyan", label: "Cyber Cyan", brand: "rgb(61 214 245)", light: "rgb(157 234 249)", ink: "rgb(14 116 144)", hexDark: "#3dd6f5", hexLight: "#0e7490" },
  { id: "emerald", label: "Matrix Emerald", brand: "rgb(52 211 153)", light: "rgb(152 232 203)", ink: "rgb(4 120 87)", hexDark: "#34d399", hexLight: "#047857" },
  { id: "amber", label: "Terminal Amber", brand: "rgb(255 176 32)", light: "rgb(254 214 142)", ink: "rgb(180 83 9)", hexDark: "#ffb020", hexLight: "#b45309" },
  { id: "rose", label: "Signal Rose", brand: "rgb(251 113 133)", light: "rgb(252 183 193)", ink: "rgb(190 18 60)", hexDark: "#fb7185", hexLight: "#be123c" },
  { id: "violet", label: "Neural Violet", brand: "rgb(167 139 250)", light: "rgb(210 196 252)", ink: "rgb(109 40 217)", hexDark: "#a78bfa", hexLight: "#6d28d9" },
];

interface SystemConfigContextValue {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleThemeMode: () => void;
  brand: BrandId;
  setBrand: (b: BrandId) => void;
  perfTier: PerfTier;
  setPerfTier: (p: PerfTier) => void;
  audioEnabled: boolean;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  audioTrack: AudioTrackId;
  setAudioTrack: (track: AudioTrackId) => void;
  entered: boolean;
  enterWorkspace: (startAudio?: boolean) => void;
  activeSection: string;
  scrollProgress: number;
  settingsOpen: boolean;
  setSettingsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  navOpen: boolean;
  setNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  reducedMotion: boolean;
  scrollToSection: (id: string) => void;
}

const SystemConfigContext = createContext<SystemConfigContextValue | null>(null);

export const SystemConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem("rp:mode");
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // ignore
    }
    return "light";
  });

  const [brand, setBrandState] = useState<BrandId>(() => {
    try {
      const saved = localStorage.getItem("rp:brand") as BrandId | null;
      if (saved && BRAND_SWATCHES.some((s) => s.id === saved)) return saved;
    } catch {
      // ignore
    }
    return "white";
  });

  const [perfTier, setPerfTierState] = useState<PerfTier>(() => {
    try {
      const saved = localStorage.getItem("rp:perf") as PerfTier | null;
      if (saved === "high" || saved === "medium" || saved === "saver") return saved;
    } catch {
      // ignore
    }
    return "high";
  });

  const [audioEnabled, setAudioEnabledState] = useState(false);
  const [audioTrack, setAudioTrackState] = useState<AudioTrackId>(() => {
    try {
      const saved = localStorage.getItem("rp:track") as AudioTrackId | null;
      if (saved && AUDIO_TRACKS.some((t) => t.id === saved)) return saved;
    } catch {
      // ignore
    }
    return "track-1";
  });
  const [entered, setEntered] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const applyThemeMode = useCallback((mode: ThemeMode) => {
    document.documentElement.dataset.mode = mode;
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#060606" : "#f6f7f9");
    try {
      localStorage.setItem("rp:mode", mode);
    } catch {
      // ignore
    }
  }, []);

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setThemeModeState(mode);
      applyThemeMode(mode);
    },
    [applyThemeMode]
  );

  const toggleThemeMode = useCallback(() => {
    setThemeMode(themeMode === "light" ? "dark" : "light");
  }, [themeMode, setThemeMode]);

  const applyBrand = useCallback((b: BrandId) => {
    const swatch = BRAND_SWATCHES.find((s) => s.id === b) || BRAND_SWATCHES[0];
    document.documentElement.style.setProperty("--brand", swatch.brand);
    document.documentElement.style.setProperty("--brand-light", swatch.light);
    document.documentElement.style.setProperty("--brand-ink", swatch.ink);
    document.documentElement.dataset.brand = b;
    try {
      localStorage.setItem("rp:brand", b);
    } catch {
      // ignore
    }
  }, []);

  const setBrand = useCallback(
    (b: BrandId) => {
      setBrandState(b);
      applyBrand(b);
    },
    [applyBrand]
  );

  const setPerfTier = useCallback((p: PerfTier) => {
    setPerfTierState(p);
    document.documentElement.dataset.perf = p;
    try {
      localStorage.setItem("rp:perf", p);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    applyThemeMode(themeMode);
    applyBrand(brand);
    document.documentElement.dataset.perf = perfTier;
  }, [themeMode, brand, perfTier, applyThemeMode, applyBrand]);

  const stopAmbientAudio = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    setAudioEnabledState(false);
  }, []);

  const playTrack = useCallback((trackId: AudioTrackId) => {
    const track = AUDIO_TRACKS.find((t) => t.id === trackId) ?? AUDIO_TRACKS[0];
    setAudioTrackState(track.id);
    try {
      localStorage.setItem("rp:track", track.id);
    } catch {
      // ignore
    }

    try {
      if (!audioElRef.current) {
        const el = new Audio();
        el.loop = true;
        el.volume = 0.35;
        el.preload = "auto";
        audioElRef.current = el;
      }

      const el = audioElRef.current;
      if (el.dataset.trackId !== track.id) {
        el.src = track.src;
        el.dataset.trackId = track.id;
        el.currentTime = 0;
      }

      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setAudioEnabledState(true);
          })
          .catch(() => {
            setAudioEnabledState(false);
          });
      } else {
        setAudioEnabledState(true);
      }
    } catch {
      setAudioEnabledState(false);
    }
  }, []);

  const setAudioTrack = useCallback(
    (trackId: AudioTrackId) => {
      playTrack(trackId);
    },
    [playTrack]
  );

  const setAudioEnabled = useCallback(
    (enabled: boolean) => {
      if (enabled) playTrack(audioTrack);
      else stopAmbientAudio();
    },
    [audioTrack, playTrack, stopAmbientAudio]
  );

  const toggleAudio = useCallback(() => {
    setAudioEnabled(!audioEnabled);
  }, [audioEnabled, setAudioEnabled]);

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.src = "";
        audioElRef.current = null;
      }
    };
  }, []);

  const enterWorkspace = useCallback(
    (startAudio?: boolean) => {
      setEntered(true);
      document.body.removeAttribute("data-locked");
      if (startAudio) {
        playTrack(audioTrack);
      }
    },
    [audioTrack, playTrack]
  );

  useEffect(() => {
    if (!entered) {
      document.body.setAttribute("data-locked", "true");
    } else {
      document.body.removeAttribute("data-locked");
    }
  }, [entered]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [entered]);

  const scrollToSection = useCallback((id: string) => {
    setNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <SystemConfigContext.Provider
      value={{
        themeMode,
        setThemeMode,
        toggleThemeMode,
        brand,
        setBrand,
        perfTier,
        setPerfTier,
        audioEnabled,
        setAudioEnabled,
        toggleAudio,
        audioTrack,
        setAudioTrack,
        entered,
        enterWorkspace,
        activeSection,
        scrollProgress,
        settingsOpen,
        setSettingsOpen,
        navOpen,
        setNavOpen,
        commandOpen,
        setCommandOpen,
        reducedMotion,
        scrollToSection,
      }}
    >
      {children}
    </SystemConfigContext.Provider>
  );
};

export const useSystemConfig = () => {
  const ctx = useContext(SystemConfigContext);
  if (!ctx) throw new Error("useSystemConfig must be used inside SystemConfigProvider");
  return ctx;
};
