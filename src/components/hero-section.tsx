"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Compass, Radio } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { TopologyCanvas } from "./topology-canvas";

const MARQUEE_ITEMS = [
  "FLUTTER SCENE 3D (WEBGL2)",
  "LAURÉAT VIBEATHON 2026 · TRANSITCI",
  "MAPLIBRE 3D · ABIDJAN",
  "CISCO ISR 4321 · DHCP · NAT · ACL",
  "SUPERVISION CENTREON · DEBIAN 13",
  "QWEN2.5-7B LORA · BAOULÉ",
  "VP SECTION DEV MOBILE · ESATIC",
  "GEODEX · POSTGIS & SHA-256",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      {/* Blueprint grid + Live interactive network/transit topology canvas */}
      <div className="pointer-events-none absolute inset-0 bg-blueprint opacity-65" />
      <TopologyCanvas />

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 md:pb-16 md:pt-14">
        {/* Telemetry header bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--signal)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--signal)]" />
            </span>
            <span className="text-[var(--text-primary)]">
              STAGE 3+ MOIS · MARS–AVRIL 2027
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
              5.3600° N, 4.0083° W · ABIDJAN
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Radio className="h-3.5 w-3.5 text-[var(--signal)]" />
              L3 SRIT · ESATIC
            </span>
          </div>
        </div>

        {/* Main architectural editorial frame */}
        <div className="relative mt-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 backdrop-blur-sm">
          {/* Blueprint corner crosshairs */}
          <span className="pointer-events-none absolute -left-2 -top-2.5 font-mono text-sm text-[var(--accent)]">
            +
          </span>
          <span className="pointer-events-none absolute -right-2 -top-2.5 font-mono text-sm text-[var(--accent)]">
            +
          </span>
          <span className="pointer-events-none absolute -bottom-2.5 -left-2 font-mono text-sm text-[var(--accent)]">
            +
          </span>
          <span className="pointer-events-none absolute -bottom-2.5 -right-2 font-mono text-sm text-[var(--accent)]">
            +
          </span>

          <div className="grid lg:grid-cols-12">
            {/* Left monumental title */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="border-b border-[var(--border-subtle)] p-6 sm:p-10 lg:col-span-8 lg:border-b-0 lg:border-r"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                DOSSIER D&apos;INGÉNIERIE // MOBILE · 3D · RÉSEAUX &amp; IA
              </p>

              <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.1rem]">
                Michel-Alberich
                <span className="block text-[var(--accent)]">
                  N&apos;Zue Kouakou
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {PROFILE.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projets"
                  className="group inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-all hover:brightness-110"
                >
                  Explorer les 3 projets
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-page)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Proposer un stage
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Right vertical spec sheet */}
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="flex flex-col justify-between divide-y divide-[var(--border-subtle)] lg:col-span-4"
            >
              <div className="p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  01 / SIGNATURE
                </p>
                <p className="mt-2 font-display text-lg font-bold leading-snug">
                  Du paquet IP Cisco jusqu&apos;au shader PBR WebGL2.
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Comprendre l&apos;infrastructure avant de coder l&apos;interface — et bâtir
                  des outils utiles, fluides même hors-ligne.
                </p>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[var(--border-subtle)]">
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                    HACKATHONS
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[var(--accent)]">
                    2×
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    Lauréat Vibeathon 2026 &amp; 1er Prix 2025
                  </p>
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                    LEADERSHIP
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[var(--signal)]">
                    VP
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)]">
                    Section Dev Mobile · Club Info ESATIC
                  </p>
                </div>
              </div>

              <div className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                  INTERACTION EN ARRIÈRE-PLAN
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-primary)]">
                  Déplace ton curseur pour router les nœuds de la topologie.
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>

      {/* Technical marquee strip */}
      <div className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 py-2.5">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[var(--accent)]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
