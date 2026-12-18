"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

export function SplitHeading({
  text,
  as = "h2",
  className = "",
  immediate = false,
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inner = el.querySelector(".split-inner");
    if (!inner) return;

    if (prefersReduced) {
      gsap.set(inner, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(inner, { yPercent: 105, opacity: 0 });
      gsap.to(inner, {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        ease: "expo.out",
        delay: immediate ? 0.15 : 0,
        scrollTrigger: immediate
          ? undefined
          : {
              trigger: el,
              start: "top 88%",
              once: true,
            },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [immediate]);

  const Tag = as;

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag className={`split-inner will-change-transform ${className}`}>
        {text}
      </Tag>
    </div>
  );
}
