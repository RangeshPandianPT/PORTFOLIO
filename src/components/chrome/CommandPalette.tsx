import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Moon,
  Search,
  Settings,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";

interface CommandItem {
  id: string;
  group: "Navigate" | "Actions";
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    commandOpen,
    setCommandOpen,
    scrollToSection,
    themeMode,
    toggleThemeMode,
    setSettingsOpen,
  } = useSystemConfig();

  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape" && commandOpen) {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, setCommandOpen]);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [commandOpen]);

  const items: CommandItem[] = useMemo(() => {
    const navCommands: CommandItem[] = NAV_ITEMS.map((nav) => ({
      id: `nav-${nav.id}`,
      group: "Navigate",
      label: `Go to ${nav.label}`,
      hint: `[${nav.index}]`,
      icon: <ArrowRight className="h-3.5 w-3.5" />,
      run: () => {
        scrollToSection(nav.id);
        setCommandOpen(false);
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume (PDF)",
        hint: "DRIVE",
        icon: <FileText className="h-3.5 w-3.5" />,
        run: () => {
          window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
          setCommandOpen(false);
        },
      },
      {
        id: "act-ieee",
        group: "Actions",
        label: "Open IEEE Publication",
        hint: "IEEE",
        icon: <Terminal className="h-3.5 w-3.5" />,
        run: () => {
          window.open("https://ieeexplore.ieee.org/document/11708973", "_blank", "noopener,noreferrer");
          setCommandOpen(false);
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "GITHUB",
        icon: <Github className="h-3.5 w-3.5" />,
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          setCommandOpen(false);
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "LINKEDIN",
        icon: <Linkedin className="h-3.5 w-3.5" />,
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          setCommandOpen(false);
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: copied ? "Email Copied to Clipboard" : `Copy Email (${PROFILE.email})`,
        hint: copied ? "COPIED" : "COPY",
        icon: copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${themeMode === "light" ? "Dark" : "Light"} Mode`,
        hint: "THEME",
        icon: themeMode === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />,
        run: () => {
          toggleThemeMode();
          setCommandOpen(false);
        },
      },
      {
        id: "act-system",
        group: "Actions",
        label: "Open System Configuration",
        hint: "SET",
        icon: <Settings className="h-3.5 w-3.5" />,
        run: () => {
          setCommandOpen(false);
          setSettingsOpen(true);
        },
      },
    ];

    return [...actionCommands, ...navCommands];
  }, [copied, scrollToSection, setCommandOpen, setSettingsOpen, themeMode, toggleThemeMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, filtered.length - 1));

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[safeIdx]) {
      e.preventDefault();
      filtered[safeIdx].run();
    }
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-outline-2 bg-charcoal shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-outline px-4 py-3">
              <Search className="h-4 w-4 flex-none text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command, section, or link..."
                className="w-full bg-transparent font-mono text-xs text-accent placeholder:text-dim focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                aria-label="Close command palette"
                className="rounded border border-outline-2 p-1 text-muted hover:border-accent hover:text-accent"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs uppercase tracking-[0.2em] text-dim">
                  No matching commands
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const active = idx === safeIdx;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIdx(idx)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between rounded px-3 py-2 text-left font-mono text-xs transition-colors ${
                            active
                              ? "bg-accent text-void font-semibold"
                              : "text-accent/85 hover:bg-surface"
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span className={active ? "text-void" : "text-muted"}>
                              {item.icon}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </span>
                          <span
                            className={`ml-3 flex-none text-[10px] uppercase tracking-widest ${
                              active ? "text-void/80" : "text-dim"
                            }`}
                          >
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-outline bg-surface px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
