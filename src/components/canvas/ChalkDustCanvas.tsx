"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  drift: number;
}

export function ChalkDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = false;
    const pointer = { x: -1000, y: -1000, vx: 0, vy: 0, prevX: -1000, prevY: -1000 };

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 18 : 58;
    const particles: Particle[] = [];

    const seed = () => {
      particles.length = 0;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 2.5,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.12 - Math.random() * 0.28,
          alpha: 0.14 + Math.random() * 0.34,
          drift: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (pointer.prevX > -500) {
        pointer.vx = Math.max(-24, Math.min(24, x - pointer.prevX));
        pointer.vy = Math.max(-24, Math.min(24, y - pointer.prevY));
      }
      pointer.x = x;
      pointer.y = y;
      pointer.prevX = x;
      pointer.prevY = y;
    };

    const draw = (time: number) => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);
      pointer.vx *= 0.92;
      pointer.vy *= 0.92;

      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < 180 * 180 && distSq > 1) {
          const force = (1 - Math.sqrt(distSq) / 180) * 0.16;
          p.vx += pointer.vx * force * 0.25 + (dx / Math.sqrt(distSq)) * force * 0.12;
          p.vy += pointer.vy * force * 0.25 + (dy / Math.sqrt(distSq)) * force * 0.12;
        }

        p.x += p.vx + Math.sin(time * 0.0005 + p.drift) * 0.14;
        p.y += p.vy;

        // Мягкое затухание скорости обратно к естественному подъёму магнезии
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + (-0.18 - (p.r - 1) * 0.04) * 0.015;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(237, 232, 223, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nextVisible = entry.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          rafId = requestAnimationFrame(draw);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    window.addEventListener("resize", resize);
    const parentEl = canvas.parentElement;
    parentEl?.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      isVisible = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      parentEl?.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
