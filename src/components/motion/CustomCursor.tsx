"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

export function CustomCursor() {
  const t = useTranslations("cursor");
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let isWatch = false;
    let isHover = false;
    let rafId = 0;

    const onMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;

      const el = event.target as HTMLElement | null;
      isWatch = Boolean(el?.closest('[data-cursor="watch"]'));
      isHover = Boolean(el?.closest('a, button, input, textarea, select, [data-cursor="interactive"]'));
    };

    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.opacity = "0";
      }
    };

    const onEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.opacity = "1";
      }
    };

    const render = () => {
      pos.x += (target.x - pos.x) * 0.15;
      pos.y += (target.y - pos.y) * 0.15;

      const ring = ringRef.current;
      const label = labelRef.current;
      if (ring && label) {
        const size = isWatch ? 84 : isHover ? 44 : 32;
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
        ring.style.transform = `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`;
        ring.style.backgroundColor = isWatch
          ? "rgba(158, 42, 43, 0.88)"
          : "rgba(166, 138, 100, 0.06)";
        ring.style.borderColor = isWatch
          ? "rgba(237, 232, 223, 0.7)"
          : isHover
          ? "rgba(237, 232, 223, 0.85)"
          : "rgba(166, 138, 100, 0.75)";
        label.style.opacity = isWatch ? "1" : "0";
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[95] overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border will-change-transform"
        style={{
          width: 32,
          height: 32,
          borderColor: "rgba(166, 138, 100, 0.75)",
          transition:
            "width 0.32s cubic-bezier(0.19, 1, 0.22, 1), height 0.32s cubic-bezier(0.19, 1, 0.22, 1), background-color 0.28s ease, border-color 0.28s ease, opacity 0.25s ease",
        }}
      >
        <span
          ref={labelRef}
          className="font-mono-tabular text-[9px] tracking-[0.16em] text-[var(--text-chalk)] uppercase opacity-0 transition-opacity duration-200 select-none"
        >
          {t("watch")}
        </span>
      </div>
    </div>
  );
}
