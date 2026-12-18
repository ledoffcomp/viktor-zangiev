"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MaskReveal({ children, className = "", delay = 0 }: MaskRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(outer, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 });
      gsap.set(inner, { scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(outer, { clipPath: "inset(48% 0% 48% 0%)", opacity: 0.2 });
      gsap.set(inner, { scale: 1.12 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          start: "top 86%",
          once: true,
        },
        delay,
      });

      tl.to(outer, {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.15,
        ease: "expo.out",
      }).to(
        inner,
        {
          scale: 1,
          duration: 1.3,
          ease: "expo.out",
        },
        0
      );
    }, outerRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
