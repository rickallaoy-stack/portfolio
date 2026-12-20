"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./theme-provider";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hub: boolean;
}

interface Packet {
  from: number;
  to: number;
  t: number;
  speed: number;
}

/**
 * Interactive topological canvas evoking both a Cisco network topology
 * and Abidjan's transit graph. Nodes gently drift, connect within range,
 * respond to cursor proximity, and route signal packets between hubs.
 */
export function TopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const mouse = { x: -9999, y: -9999 };

    const NODE_COUNT = 26;
    const LINK_DIST = 165;
    const nodes: NodePoint[] = [];
    const packets: Packet[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: i % 5 === 0 ? 3.4 : 2,
        hub: i % 5 === 0,
      });
    }

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    const isDark = theme === "dark";
    const lineColor = isDark ? "245, 242, 235" : "17, 19, 23";
    const accentColor = isDark ? "#F26430" : "#D94E1F";
    const signalColor = isDark ? "#2CEAA3" : "#0D8A5F";

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 12 || n.x > width - 12) n.vx *= -1;
          if (n.y < 12 || n.y > height - 12) n.vy *= -1;

          // Subtle magnetic pull toward cursor
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 18) {
            n.x += (dx / dist) * 0.25;
            n.y += (dy / dist) * 0.25;
          }
        }
      }

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * (isDark ? 0.22 : 0.16);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Occasionally spawn a packet along connected edges
            if (
              !prefersReducedMotion &&
              packets.length < 7 &&
              Math.random() < 0.0025
            ) {
              packets.push({
                from: i,
                to: j,
                t: 0,
                speed: 0.012 + Math.random() * 0.014,
              });
            }
          }
        }
      }

      // Draw cursor links
      for (const n of nodes) {
        const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
        if (d < 140) {
          ctx.strokeStyle = isDark
            ? `rgba(242, 100, 48, ${(1 - d / 140) * 0.45})`
            : `rgba(217, 78, 31, ${(1 - d / 140) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Draw & advance packets
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        const a = nodes[p.from];
        const b = nodes[p.to];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > LINK_DIST * 1.2 || p.t >= 1) {
          packets.splice(k, 1);
          continue;
        }
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = k % 2 === 0 ? accentColor : signalColor;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
        p.t += p.speed;
      }

      // Draw nodes
      for (const n of nodes) {
        ctx.fillStyle = n.hub
          ? accentColor
          : isDark
            ? "rgba(245, 242, 235, 0.5)"
            : "rgba(17, 19, 23, 0.4)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        if (n.hub) {
          ctx.strokeStyle = isDark
            ? "rgba(242, 100, 48, 0.35)"
            : "rgba(217, 78, 31, 0.3)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius + 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
