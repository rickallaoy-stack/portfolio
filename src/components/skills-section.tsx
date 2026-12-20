"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

const LEVEL_STYLES: Record<string, string> = {
  "Intermédiaire à avancé": "border-[var(--signal)] text-[var(--signal)]",
  Intermédiaire: "border-[var(--accent)] text-[var(--accent)]",
  Notions: "border-[var(--border-strong)] text-[var(--text-secondary)]",
  "Outil quotidien": "border-[var(--border-strong)] text-[var(--text-primary)]",
};

export function SkillsSection() {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const current = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section id="competences" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 border-b border-[var(--border-subtle)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              02 // DOUBLE ADN TECHNIQUE
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Code applicatif × Infrastructures réseaux
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-4">
            Des niveaux honnêtes, alignés sur mon CV : Flutter/Dart, Supabase, Python et réseaux
            Cisco au cœur, complétés par l&apos;IA locale et la supervision Linux.
          </p>
        </div>

        {/* Architectural segmented tabs */}
        <div
          role="tablist"
          aria-label="Catégories de compétences"
          className="mt-8 grid grid-cols-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:grid-cols-4"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const isActive = group.id === activeId;
            return (
              <button
                key={group.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveId(group.id)}
                className={`relative border-b border-r border-[var(--border-subtle)] px-4 py-4 text-left transition-colors last:border-r-0 sm:border-b-0 ${
                  isActive
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]/60 hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className={`block font-mono text-[10px] uppercase tracking-widest ${
                    isActive ? "text-white/80" : "text-[var(--accent)]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="mt-1 block font-display text-sm font-bold uppercase tracking-tight">
                  {group.label}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-6"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
              // {current.description}
            </p>

            <div className="mt-5 grid gap-px border border-[var(--border-subtle)] bg-[var(--border-subtle)] sm:grid-cols-2">
              {current.items.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-[var(--bg-surface)] p-6 transition-colors hover:bg-[var(--bg-subtle)]/35"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">{skill.name}</h3>
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${LEVEL_STYLES[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
