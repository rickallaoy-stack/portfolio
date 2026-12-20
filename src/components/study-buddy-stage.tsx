"use client";

import { useState } from "react";
import Image from "next/image";
import { Box, ExternalLink, Maximize2, Play, Power } from "lucide-react";
import { BASE_PATH } from "@/data/portfolio";

interface StudyBuddyStageProps {
  demoUrl: string;
}

export function StudyBuddyStage({ demoUrl }: StudyBuddyStageProps) {
  const [launched, setLaunched] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden border border-[var(--border-strong)] bg-[#090B10] text-[#F5F2EB]">
      {/* Lab viewport header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/50 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <Box className="h-3.5 w-3.5 text-[#F26430]" />
          <span className="text-[#F5F2EB]">FIG. 01 // WEBGL2 VIEWPORT</span>
          <span className="hidden text-white/40 sm:inline">· FLUTTER_SCENE</span>
        </div>
        <div className="flex items-center gap-2">
          {launched && (
            <button
              type="button"
              onClick={() => {
                setLaunched(false);
                setLoaded(false);
              }}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] text-white/80 transition-colors hover:border-rose-400/60 hover:text-white"
            >
              <Power className="h-3 w-3 text-rose-400" />
              Arrêter
            </button>
          )}
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[#F26430]/50 bg-[#F26430]/15 px-2.5 py-1 text-[10px] text-[#F26430] transition-colors hover:bg-[#F26430] hover:text-white"
          >
            <Maximize2 className="h-3 w-3" />
            Plein écran
          </a>
        </div>
      </div>

      {!launched ? (
        <div className="relative flex min-h-[360px] flex-col items-center justify-center px-6 py-10 text-center sm:min-h-[410px]">
          {/* Blueprint reticle lines */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px]" />
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#F26430]/15 blur-3xl" />

          <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden border border-[#F26430]/50 bg-black/50 p-1 shadow-2xl">
            <Image
              src={`${BASE_PATH}/images/study-buddy-icon.png`}
              alt="Icône Study Buddy 3D"
              width={80}
              height={80}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="relative mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#2CEAA3]">
            ● PRÊT AU LANCEMENT · 0 CHARGE GPU AU REPOS
          </p>

          <h4 className="relative mt-2.5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Lancer l&apos;atelier 3D Study Buddy
          </h4>
          <p className="relative mt-2 max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
            Caméra orbitale interactive, écran de laptop 3D cliquable (Pomodoro live), shader PBR
            GLSL custom et Studio 3D Lab directement dans cette fenêtre.
          </p>

          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setLaunched(true)}
              className="inline-flex items-center gap-2 bg-[#F26430] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-all hover:brightness-110"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Démarrer WebGL2
            </button>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-4 py-3 font-mono text-xs uppercase tracking-wider text-white/85 transition-colors hover:border-white/50"
            >
              Nouvel onglet
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative mt-8 grid w-full max-w-md grid-cols-3 border border-white/10 bg-black/40 font-mono text-[10px] uppercase tracking-wider text-white/70">
            <div className="border-r border-white/10 p-2.5">
              <span className="block text-[#F26430]">60 FPS</span>
              Mali-G57
            </div>
            <div className="border-r border-white/10 p-2.5">
              <span className="block text-[#2CEAA3]">~8 CALLS</span>
              Batching 3D
            </div>
            <div className="p-2.5">
              <span className="block text-white">PBR GLSL</span>
              focus_orb.fmat
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-[470px] w-full bg-[#090B10] sm:h-[520px]">
          {!loaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#090B10]/95">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#F26430] border-t-transparent" />
              <p className="font-mono text-xs uppercase tracking-widest text-white/75">
                Compilation shaders WebGL2…
              </p>
            </div>
          )}
          <iframe
            src={demoUrl}
            title="Study Buddy 3D — Démo WebGL2 interactive"
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0"
            allow="fullscreen; autoplay"
          />
        </div>
      )}
    </div>
  );
}
