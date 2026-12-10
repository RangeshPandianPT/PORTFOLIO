import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useSystemConfig } from "@/hooks/useSystemConfig";

export const FooterSection: React.FC = () => {
  const { scrollToSection } = useSystemConfig();

  return (
    <footer className="relative z-10 border-t border-outline bg-void/90 pb-24 pt-10 lg:pb-24">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-10 lg:px-14">
        <div className="space-y-1 font-mono text-micro uppercase tracking-[0.22em]">
          <p className="text-accent">
            © {PROFILE.year} {PROFILE.name}
          </p>
          <p className="text-dim">
            {PROFILE.title} · {PROFILE.location}
          </p>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("home")}
          data-cursor="hover"
          className="inline-flex items-center gap-2 rounded border border-outline-2 bg-charcoal/80 px-4 py-2 font-mono text-micro uppercase tracking-[0.22em] text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
};
