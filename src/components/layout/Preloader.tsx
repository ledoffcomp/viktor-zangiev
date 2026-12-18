"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";

const SESSION_KEY = "vz_preloader_seen_v1";

export function Preloader() {
  const t = useTranslations("preloader");
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !overlayRef.current || !lineRef.current || !yearRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const counter = { val: 1962 };
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
        },
      });

      gsap.set(overlayRef.current, {
        clipPath: "inset(0% 0% 0% 0%)",
      });
      gsap.set(lineRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      tl.to(lineRef.current, {
        scaleX: 1,
        duration: 1.45,
        ease: "power3.inOut",
      })
        .to(
          counter,
          {
            val: 2026,
            duration: 1.45,
            ease: "power2.inOut",
            onUpdate: () => {
              if (!yearRef.current) return;
              const current = Math.round(counter.val);
              if (current < 1978) {
                yearRef.current.textContent = String(current);
              } else if (current < 1998) {
                yearRef.current.textContent = "1989";
              } else {
                yearRef.current.textContent = String(Math.min(current, 2026));
              }
            },
          },
          0
        )
        .to(overlayRef.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.85,
          ease: "expo.inOut",
          delay: 0.15,
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="preloader-layer fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111010] px-8"
      aria-hidden="true"
    >
      <p className="eyebrow mb-8 opacity-75">{t("label")}</p>
      <div className="w-full max-w-md">
        <div className="flex items-baseline justify-between font-mono-tabular text-[11px] tracking-[0.2em] text-[var(--text-muted)] mb-3">
          <span>1962</span>
          <span
            ref={yearRef}
            className="text-lg text-[var(--text-chalk)] tracking-[0.14em]"
          >
            1962
          </span>
          <span>2026</span>
        </div>
        <div className="h-px w-full bg-[var(--line-hairline)] overflow-hidden">
          <div
            ref={lineRef}
            className="h-full w-full bg-[var(--accent-bronze)]"
          />
        </div>
      </div>
    </div>
  );
}
