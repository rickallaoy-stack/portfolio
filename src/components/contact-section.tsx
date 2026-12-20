"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative border border-[var(--border-strong)] bg-[var(--bg-surface)]">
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
            <div className="border-b border-[var(--border-subtle)] p-7 sm:p-11 lg:col-span-7 lg:border-b-0 lg:border-r">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                04 // CONTACT &amp; DISPONIBILITÉ STAGE
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl">
                Prêt pour un stage concret dès mars–avril 2027
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Je recherche un <strong>stage de 3 mois minimum</strong> en{" "}
                <strong>Développement Mobile / Web</strong> ou en{" "}
                <strong>Systèmes, Réseaux &amp; Infrastructures IT</strong>. Basé à Abidjan,
                ouvert aux missions sur place ou hybrides.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-all hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  Écrire un email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-3.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--signal)]" />
                      Copié dans le presse-papiers
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--text-secondary)]" />
                      {PROFILE.email}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] lg:col-span-5">
              <a
                href={PROFILE.phoneHref}
                className="group flex items-center justify-between p-6 transition-colors hover:bg-[var(--bg-subtle)]/40"
              >
                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                      TÉLÉPHONE
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold">
                      {PROFILE.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-6 transition-colors hover:bg-[var(--bg-subtle)]/40"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-4 w-4 text-[var(--accent)]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                      GITHUB PRINCIPAL
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-semibold">
                      github.com/{PROFILE.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>

              <div className="flex items-center gap-3.5 p-6">
                <MapPin className="h-4 w-4 text-[var(--signal)]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                    LOCALISATION
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold">
                    {PROFILE.location} · UTC+0
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] sm:flex-row">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
          <p>ABIDJAN BLUEPRINT · NEXT.JS · TAILWIND CSS</p>
        </footer>
      </div>
    </section>
  );
}
