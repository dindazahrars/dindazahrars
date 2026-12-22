"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  depth: number;
  color: string;
  vy: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  color: string;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

const STAR_COLORS = [
  "255, 255, 255",
  "196, 181, 253", // violet
  "249, 168, 212", // pink
  "125, 211, 252", // cyan
  "253, 230, 138", // warm gold star
];

export default function CosmicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Richer, multi-depth starfield with gentle continuous cosmic drift
    const starCount = Math.min(200, Math.max(115, Math.floor((width * height) / 8500)));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.9 + 0.5,
      baseAlpha: Math.random() * 0.65 + 0.3,
      twinkleSpeed: Math.random() * 0.04 + 0.015,
      phase: Math.random() * Math.PI * 2,
      depth: Math.random() * 1.1 + 0.25,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      vy: -(Math.random() * 0.16 + 0.04),
    }));

    const meteors: ShootingStar[] = [];
    const cursorDust: DustParticle[] = [];

    const spawnMeteor = () => {
      const fromLeft = Math.random() > 0.55;
      const x = fromLeft ? Math.random() * width * 0.5 : width * 0.4 + Math.random() * width * 0.65;
      const y = -15 + Math.random() * height * 0.25;
      const speed = 11 + Math.random() * 8;
      const angle = fromLeft
        ? Math.PI / 5 + (Math.random() * 0.2 - 0.1)
        : (Math.PI * 3.1) / 4 + (Math.random() * 0.2 - 0.1);
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 115 + Math.random() * 95,
        life: 0,
        maxLife: 45 + Math.random() * 25,
        color:
          Math.random() > 0.5
            ? "196, 181, 253"
            : Math.random() > 0.5
            ? "249, 168, 212"
            : "125, 211, 252",
      });
    };

    const mouse = { x: -9999, y: -9999, smoothX: 0, smoothY: 0, lastDust: 0 };
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const now = performance.now();
      if (!prefersReducedMotion && now - mouse.lastDust > 28 && cursorDust.length < 48) {
        mouse.lastDust = now;
        cursorDust.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7 - 0.35,
          r: Math.random() * 2 + 0.9,
          life: 0,
          maxLife: 26 + Math.random() * 18,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        });
      }
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    let rafId = 0;
    let frame = 0;

    // Seed an early shooting star right after opening
    if (!prefersReducedMotion) {
      setTimeout(() => spawnMeteor(), 2800);
    }

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const targetOffsetX = mouse.x > 0 ? (mouse.x / width - 0.5) * 34 : 0;
      const targetOffsetY = mouse.y > 0 ? (mouse.y / height - 0.5) * 28 : 0;
      mouse.smoothX += (targetOffsetX - mouse.smoothX) * 0.055;
      mouse.smoothY += (targetOffsetY - mouse.smoothY) * 0.055;

      const scrollY = window.scrollY || 0;

      // Flowing live aurora nebula wave glow
      if (!prefersReducedMotion) {
        const waveX = width * 0.5 + Math.sin(frame * 0.004) * width * 0.18;
        const waveY = height * 0.28 + Math.cos(frame * 0.003) * 60;
        const aurora = ctx.createRadialGradient(
          waveX,
          waveY,
          20,
          waveX,
          waveY,
          Math.max(width, height) * 0.48
        );
        aurora.addColorStop(0, "rgba(139, 92, 246, 0.12)");
        aurora.addColorStop(0.45, "rgba(236, 72, 153, 0.06)");
        aurora.addColorStop(1, "rgba(6, 6, 11, 0)");
        ctx.fillStyle = aurora;
        ctx.fillRect(0, 0, width, height);
      }

      const nearCursor: { sx: number; sy: number; dist: number }[] = [];

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.y += s.vy * s.depth;
          if (s.y < -4) s.y = height + 4;
        }

        const twinkle = prefersReducedMotion
          ? 0.85
          : 0.45 + 0.55 * Math.sin(frame * s.twinkleSpeed + s.phase);
        const alpha = Math.min(1, s.baseAlpha * twinkle);

        const sx = (((s.x - mouse.smoothX * s.depth) % width) + width) % width;
        const sy =
          (((s.y - scrollY * 0.16 * s.depth - mouse.smoothY * s.depth) % height) +
            height) %
          height;

        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Cross-sparkle on brightest stars
        if (s.r > 1.6 && twinkle > 0.78) {
          const arm = s.r * 3.8;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.strokeStyle = `rgba(${s.color}, ${(alpha * 0.35).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        if (mouse.x > 0) {
          const dist = Math.hypot(sx - mouse.x, sy - mouse.y);
          if (dist < 145) nearCursor.push({ sx, sy, dist });
        }
      }

      // Interactive constellation lines around mouse
      if (nearCursor.length > 0 && !prefersReducedMotion) {
        for (let i = 0; i < nearCursor.length; i++) {
          const a = nearCursor[i];
          const opacity = (1 - a.dist / 145) * 0.3;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(167, 139, 250, ${opacity.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();

          for (let j = i + 1; j < nearCursor.length; j++) {
            const b = nearCursor[j];
            const pairDist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (pairDist < 105) {
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.strokeStyle = `rgba(244, 114, 182, ${((1 - pairDist / 105) * 0.22).toFixed(3)})`;
              ctx.lineWidth = 0.65;
              ctx.stroke();
            }
          }
        }
      }

      // Mouse glitter dust trail
      for (let i = cursorDust.length - 1; i >= 0; i--) {
        const d = cursorDust[i];
        d.x += d.vx;
        d.y += d.vy;
        d.life++;
        const op = Math.max(0, 1 - d.life / d.maxLife);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * op, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.color}, ${(op * 0.85).toFixed(3)})`;
        ctx.fill();
        if (d.life >= d.maxLife) cursorDust.splice(i, 1);
      }

      // Frequent vibrant shooting stars & comets (video-like rhythm)
      if (!prefersReducedMotion && frame % 95 === 20 && meteors.length < 3) {
        spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life++;

        const progress = m.life / m.maxLife;
        const opacity =
          progress < 0.18
            ? progress / 0.18
            : Math.max(0, 1 - (progress - 0.18) / 0.82);

        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.length;
        const tailY = m.y - (m.vy / mag) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${opacity.toFixed(3)})`);
        grad.addColorStop(0.3, `rgba(${m.color}, ${(opacity * 0.85).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${m.color}, 0)`);

        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.stroke();

        // Glowing comet head halo
        ctx.beginPath();
        ctx.arc(m.x, m.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.color}, ${(opacity * 0.38).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity.toFixed(3)})`;
        ctx.fill();

        if (m.life >= m.maxLife) meteors.splice(i, 1);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
