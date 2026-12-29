"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  phase: number;
}

/**
 * Minimal interactive dot-field rendered on a 2D canvas.
 * Gives subtle spatial depth without heavy WebGL/Three.js overhead.
 */
export function AmbientGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let points: NodePoint[] = [];

    const mouse = { x: -9999, y: -9999, active: false };
    const spacing = 48;
    const radius = 150;

    const buildGrid = () => {
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      points = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          points.push({
            baseX: bx,
            baseY: by,
            x: bx,
            y: by,
            phase: (r * 0.45 + c * 0.35) % (Math.PI * 2),
          });
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        ctx.fillStyle = "rgba(148, 163, 184, 0.14)";
        ctx.beginPath();
        ctx.arc(p.baseX, p.baseY, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0007;

      const nearby: { p: NodePoint; influence: number }[] = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const driftX = Math.sin(t + p.phase) * 1.4;
        const driftY = Math.cos(t * 0.9 + p.phase) * 1.4;

        let targetX = p.baseX + driftX;
        let targetY = p.baseY + driftY;
        let influence = 0;

        if (mouse.active) {
          const dx = mouse.x - p.baseX;
          const dy = mouse.y - p.baseY;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            influence = Math.pow(1 - dist / radius, 1.8);
            targetX += dx * influence * 0.14;
            targetY += dy * influence * 0.14;
          }
        }

        p.x += (targetX - p.x) * 0.12;
        p.y += (targetY - p.y) * 0.12;

        if (influence > 0.08) {
          nearby.push({ p, influence });
        }

        const alpha = 0.13 + influence * 0.52;
        const size = 1 + influence * 1.25;
        ctx.fillStyle =
          influence > 0.05
            ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
            : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connect closely illuminated neighboring dots with faint hairlines.
      for (let i = 0; i < nearby.length; i++) {
        const a = nearby[i];
        for (let j = i + 1; j < nearby.length; j++) {
          const b = nearby[j];
          const dist = Math.hypot(a.p.x - b.p.x, a.p.y - b.p.y);
          if (dist < spacing * 1.65) {
            const lineAlpha =
              Math.min(a.influence, b.influence) *
              (1 - dist / (spacing * 1.65)) *
              0.24;
            if (lineAlpha > 0.01) {
              ctx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.beginPath();
              ctx.moveTo(a.p.x, a.p.y);
              ctx.lineTo(b.p.x, b.p.y);
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    const handleVisibility = () => {
      if (prefersReducedMotion) return;
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrameId);
      } else {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    resize();

    if (prefersReducedMotion) {
      drawStatic();
      const handleStaticResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener("resize", handleStaticResize);
      return () => {
        window.removeEventListener("resize", handleStaticResize);
      };
    }

    animationFrameId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_78%_72%_at_50%_46%,black_30%,transparent_100%)]"
    />
  );
}
