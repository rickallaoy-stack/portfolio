"use client";

import { useEffect, useState } from "react";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./theme-provider";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#projets", num: "01", label: "Projets" },
  { href: "#competences", num: "02", label: "Double ADN" },
  { href: "#parcours", num: "03", label: "Parcours" },
  { href: "#contact", num: "04", label: "Contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [abidjanTime, setAbidjanTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Africa/Abidjan",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(now);
      setAbidjanTime(fmt);
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center border border-[var(--accent)] bg-[var(--bg-surface)] font-display text-sm font-extrabold tracking-tighter text-[var(--text-primary)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-white">
            MA
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[var(--signal)]" />
          </span>
          <div className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-bold leading-none tracking-tight">
              {PROFILE.shortName}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
              ABJ · {abidjanTime} UTC
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-center gap-1.5 px-3 py-2 text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span className="font-mono text-[10px] text-[var(--accent)]">
                {link.num}
              </span>
              <span className="border-b border-transparent pb-0.5 group-hover:border-[var(--accent)]">
                {link.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] sm:inline-flex"
          >
            <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
            {PROFILE.handle}
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Passer en mode papier jour" : "Passer en mode encre nuit"}
            className="flex h-9 items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span className="hidden sm:inline">Jour</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span className="hidden sm:inline">Nuit</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Ouvrir le menu"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] md:hidden"
          >
            <div className="flex flex-col px-4 py-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 border-b border-[var(--border-subtle)] py-3 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] last:border-b-0"
                >
                  <span className="text-[var(--accent)]">{link.num}</span>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
