"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export function RatingStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        tweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });
      });

      return () => {
        tweenRef.current = null;
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  const items = SITE.movingStrip;

  return (
    <section
      ref={containerRef}
      aria-label="Clinic highlights"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.play()}
      className="bg-raspberry text-cream py-4 overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2"
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
            className={`flex shrink-0 items-center gap-7 px-4 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase ${
              dup === 1
                ? "motion-reduce:hidden"
                : "motion-reduce:flex-wrap motion-reduce:justify-center"
            }`}
          >
            {items.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-7 whitespace-nowrap"
              >
                <span>{item}</span>
                <img
                  src="/images/butterfly.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 brightness-0 invert"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
