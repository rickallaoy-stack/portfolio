"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  Github,
  Moon,
  Sun,
  Sunset,
} from "lucide-react";
import { BASE_PATH, FEATURED_PROJECTS, OTHER_PROJECTS } from "@/data/portfolio";
import { StudyBuddyStage } from "./study-buddy-stage";

type AmbienceMode = "day" | "twilight" | "night";

const AMBIENCE_CONFIG: Record<
  AmbienceMode,
  {
    label: string;
    time: string;
    bg: string;
    route: string;
    text: string;
    icon: typeof Sun;
  }
> = {
  day: {
    label: "Jour",
    time: "12:30 UTC",
    bg: "from-[#dff2ec] via-[#e8f0f5] to-[#f4efe6]",
    route: "#0d8a5f",
    text: "text-slate-900",
    icon: Sun,
  },
  twilight: {
    label: "Crépuscule",
    time: "18:15 UTC",
    bg: "from-[#2d1b3d] via-[#5e2a3a] to-[#c95b38]",
    route: "#fbbf24",
    text: "text-amber-50",
    icon: Sunset,
  },
  night: {
    label: "Nuit",
    time: "21:45 UTC",
    bg: "from-[#070b14] via-[#0e172a] to-[#132035]",
    route: "#2ceaa3",
    text: "text-slate-100",
    icon: Moon,
  },
};

function TransitAmbiencePreview() {
  const [mode, setMode] = useState<AmbienceMode>("twilight");
  const current = AMBIENCE_CONFIG[mode];

  return (
    <div className="border border-[var(--border-subtle)] bg-[var(--bg-page)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-2 font-mono text-[10px] uppercase tracking-wider">
        <span className="text-[var(--text-secondary)]">
          SIMULATEUR AMBIANCE ABIDJAN · {current.time}
        </span>
        <div className="flex gap-1">
          {(["day", "twilight", "night"] as AmbienceMode[]).map((m) => {
            const Icon = AMBIENCE_CONFIG[m].icon;
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3 w-3" />
                {AMBIENCE_CONFIG[m].label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`relative h-40 overflow-hidden bg-gradient-to-br p-4 transition-all duration-500 ${current.bg} ${current.text}`}
      >
        {/* Stylized SVG transit corridor Plateau -> Cocody -> Yopougon */}
        <svg
          viewBox="0 0 360 120"
          className="h-full w-full"
          aria-label="Aperçu schématique du réseau TransitCI"
        >
          <path
            d="M 28 86 Q 110 22 186 58 T 330 34"
            fill="none"
            stroke={current.route}
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <circle cx="28" cy="86" r="6" fill="#2563eb" />
          <circle cx="186" cy="58" r="7" fill="#10b981" />
          <circle cx="330" cy="34" r="6" fill="#f97316" />
          <text x="16" y="108" fill="currentColor" fontSize="9" fontFamily="monospace">
            YOPOUGON (GBAKA)
          </text>
          <text x="150" y="80" fill="currentColor" fontSize="9" fontFamily="monospace">
            PLATEAU (SOTRA)
          </text>
          <text x="258" y="22" fill="currentColor" fontSize="9" fontFamily="monospace">
            COCODY (WORO)
          </text>
        </svg>

        <div className="absolute bottom-2.5 right-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
          <Image
            src={`${BASE_PATH}/images/transitbot-avatar.png`}
            alt="TransitBot"
            width={14}
            height={14}
            className="h-3.5 w-3.5 rounded-full object-cover"
          />
          TransitBot Gemini · Actif
        </div>
      </div>
    </div>
  );
}

function EsaticLayoutMiniLab() {
  const [axis, setAxis] = useState<"row" | "column">("row");
  const [align, setAlign] = useState<"between" | "center">("between");

  return (
    <div className="border border-[var(--border-subtle)] bg-[var(--bg-page)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-2 font-mono text-[10px] uppercase tracking-wider">
        <span className="text-[var(--text-secondary)]">MINI FLUTTER LAYOUT LAB</span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setAxis((a) => (a === "row" ? "column" : "row"))}
            className="bg-[var(--accent)] px-2 py-1 text-[10px] text-white"
          >
            {axis === "row" ? "Row()" : "Column()"}
          </button>
          <button
            type="button"
            onClick={() => setAlign((a) => (a === "between" ? "center" : "between"))}
            className="border border-[var(--border-subtle)] px-2 py-1 text-[10px] text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            {align === "between" ? "spaceBetween" : "center"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 items-center gap-3 p-3.5">
        <pre className="col-span-7 overflow-x-auto bg-[var(--bg-subtle)]/70 p-2.5 font-mono text-[10px] leading-relaxed text-[var(--text-primary)]">
{`${axis === "row" ? "Row" : "Column"}(
  mainAxisAlignment:
    MainAxisAlignment.${align === "between" ? "spaceBetween" : "center"},
  children: [AppCard(), Quiz(), Lab()],
)`}
        </pre>

        <div className="col-span-5 flex h-28 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2">
          <div
            className={`flex h-full w-full gap-1.5 transition-all ${
              axis === "row" ? "flex-row items-center" : "flex-col"
            } ${align === "between" ? "justify-between" : "justify-center"}`}
          >
            <span className="h-5 w-5 shrink-0 bg-[var(--accent)]" />
            <span className="h-5 w-5 shrink-0 bg-[var(--signal)]" />
            <span className="h-5 w-5 shrink-0 border border-[var(--text-primary)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [studyBuddy, transitci, esatic] = FEATURED_PROJECTS;

  return (
    <section id="projets" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial section header */}
        <div className="grid gap-6 border-b border-[var(--border-subtle)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              01 // SÉLECTION DE PROJETS INTERACTIFS
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Trois démonstrateurs, zéro maquette statique
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-4">
            Chaque projet phare embarque son propre laboratoire interactif — scène 3D WebGL2,
            simulateur d&apos;ambiances Abidjan et mini Flutter Layout Lab.
          </p>
        </div>

        {/* FIG. 01 — Study Buddy 3D */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative mt-10 border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          <span className="pointer-events-none absolute -left-2 -top-2.5 font-mono text-sm text-[var(--accent)]">
            +
          </span>
          <span className="pointer-events-none absolute -right-2 -top-2.5 font-mono text-sm text-[var(--accent)]">
            +
          </span>

          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-[var(--border-subtle)] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                  <span className="text-[var(--accent)]">FIG. 01 // 3D TEMPS RÉEL</span>
                  <span className="text-[var(--text-secondary)]">{studyBuddy.year}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight">
                  {studyBuddy.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                  {studyBuddy.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {studyBuddy.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                  {studyBuddy.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {studyBuddy.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={studyBuddy.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-4 w-4" />
                    Code source
                  </a>
                  {studyBuddy.demoUrl && (
                    <a
                      href={studyBuddy.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all hover:brightness-110"
                    >
                      Démo plein écran
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 lg:col-span-7">
              {studyBuddy.demoUrl && <StudyBuddyStage demoUrl={studyBuddy.demoUrl} />}
            </div>
          </div>
        </motion.article>

        {/* FIG. 02 & FIG. 03 — TransitCI + ESATIC Dev Mobile */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* FIG. 02 TransitCI */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                <span className="inline-flex items-center gap-1.5 text-[var(--signal)]">
                  <Award className="h-3.5 w-3.5" />
                  FIG. 02 // LAURÉAT VIBEATHON 2026
                </span>
                <span className="text-[var(--text-secondary)]">{transitci.year}</span>
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1.5">
                  <Image
                    src={transitci.icon}
                    alt="Logo TransitCI"
                    width={44}
                    height={44}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                    {transitci.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{transitci.category}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {transitci.summary}
              </p>

              <div className="mt-5">
                <TransitAmbiencePreview />
              </div>

              <ul className="mt-5 space-y-2">
                {transitci.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--signal)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {transitci.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                {transitci.demoUrl && (
                  <a
                    href={transitci.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all hover:brightness-110"
                  >
                    Ouvrir la démo live
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={transitci.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>

          {/* FIG. 03 Section Dev Mobile ESATIC */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                <span className="text-[var(--accent)]">FIG. 03 // VP CLUB INFO ESATIC</span>
                <span className="text-[var(--text-secondary)]">{esatic.year}</span>
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1.5">
                  <Image
                    src={esatic.icon}
                    alt="Icône Section Dev Mobile ESATIC"
                    width={44}
                    height={44}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                    {esatic.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{esatic.category}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {esatic.summary}
              </p>

              <div className="mt-5">
                <EsaticLayoutMiniLab />
              </div>

              <ul className="mt-5 space-y-2">
                {esatic.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {esatic.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={esatic.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                {esatic.secondaryUrl && (
                  <a
                    href={esatic.secondaryUrl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    {esatic.secondaryUrl.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        </div>

        {/* Archive / Index of other CV works */}
        <div className="mt-16 border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-5 py-3 font-mono text-[11px] uppercase tracking-widest">
            <span className="font-semibold">INDEX COMPLÉMENTAIRE // IA, IOT &amp; RÉSEAUX</span>
            <span className="text-[var(--text-secondary)]">4 RÉALISATIONS DU CV</span>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {OTHER_PROJECTS.map((item, i) => (
              <div
                key={item.title}
                className="grid gap-4 p-5 transition-colors hover:bg-[var(--bg-subtle)]/40 md:grid-cols-12 md:items-center"
              >
                <div className="font-mono text-xs text-[var(--accent)] md:col-span-1">
                  0{i + 4}
                </div>
                <div className="md:col-span-4">
                  <h4 className="font-display text-base font-bold">{item.title}</h4>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {item.domain} · {item.year}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)] md:col-span-5">
                  {item.description}
                </p>
                <div className="flex items-center justify-between gap-2 md:col-span-2 md:justify-end">
                  {item.repoUrl ? (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-[var(--border-strong)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                      Projet CV
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
