"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap, Users } from "lucide-react";
import { TIMELINE, PROFILE } from "@/data/portfolio";

const TYPE_META = {
  distinction: {
    icon: Award,
    label: "DISTINCTION",
    accent: "text-[var(--accent)]",
  },
  engagement: {
    icon: Users,
    label: "ENGAGEMENT",
    accent: "text-[var(--signal)]",
  },
  formation: {
    icon: GraduationCap,
    label: "FORMATION",
    accent: "text-[var(--text-primary)]",
  },
};

export function TimelineSection() {
  return (
    <section id="parcours" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 border-b border-[var(--border-subtle)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              03 // PARCOURS, PRIX &amp; ENGAGEMENT
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Terrain, hackathons et vie associative
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
            {PROFILE.languages.map((lang) => (
              <span
                key={lang.name}
                className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
              >
                {lang.name} · <strong className="text-[var(--text-primary)]">{lang.level}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 divide-y divide-[var(--border-subtle)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {TIMELINE.map((item, idx) => {
            const meta = TYPE_META[item.type];
            const Icon = meta.icon;
            return (
              <motion.div
                key={`${item.period}-${item.title}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="grid gap-4 p-6 transition-colors hover:bg-[var(--bg-subtle)]/35 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-primary)]">
                    {item.period}
                  </p>
                  <p
                    className={`mt-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest ${meta.accent}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {meta.label}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                    {item.org}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
                    >
                      {item.link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
