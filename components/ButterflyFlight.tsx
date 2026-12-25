"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ButterflyFlight() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const wingsRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    const wrap = wrapRef.current;
    const wings = wingsRef.current;
    if (!wrap || !wings) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const hero = document.getElementById("hero-section");
        const target = document.getElementById("final-cta-heading");
        if (!hero || !target) return;

        gsap.set(wrap, { opacity: 0 });

        const flapTween = gsap.to(wings, {
          scaleX: 0.45,
          duration: 0.45,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          paused: true,
        });

        ScrollTrigger.create({
          trigger: hero,
          start: "bottom 75%",
          endTrigger: target,
          end: "center center",
          scrub: 0.6,
          onEnter: () => flapTween.play(),
          onLeave: () => flapTween.pause(0),
          onEnterBack: () => flapTween.play(),
          onLeaveBack: () => flapTween.pause(0),
          onUpdate: (self) => {
            const p = self.progress;
            const vw = window.innerWidth;
            const vh = window.innerHeight;

            if (p <= 0.01) {
              gsap.set(wrap, { opacity: 0 });
              return;
            }

            const targetRect = target.getBoundingClientRect();
            const safeMarginX = Math.max(vw - 44, vw * 0.94);
            const curveSway = Math.sin(p * Math.PI * 3) * 14;

            let x = safeMarginX + curveSway;
            let y = vh * (0.22 + p * 0.48) + Math.cos(p * Math.PI * 2) * 18;
            let rotate = Math.sin(p * Math.PI * 3) * 14 - 8;

            if (p > 0.85) {
              const blend = (p - 0.85) / 0.15;
              const landX = Math.min(targetRect.right + 18, vw - 44);
              const landY = targetRect.top + targetRect.height / 2 - 16;
              x = x + (landX - x) * blend;
              y = y + (landY - y) * blend;
              rotate = rotate * (1 - blend);
            }

            gsap.set(wrap, {
              opacity: Math.min(p * 6, 1),
              x,
              y,
              rotation: rotate,
            });
          },
        });
      }
    );

    return () => mm.revert();
  });

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block opacity-0 will-change-transform"
    >
      <img
        ref={wingsRef}
        src="/images/butterfly.svg"
        alt=""
        className="h-8 w-8 drop-shadow-sm"
      />
    </div>
  );
}
