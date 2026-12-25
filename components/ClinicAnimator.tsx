"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ClinicAnimator({
  imageSlot,
  textSlot,
}: {
  imageSlot: ReactNode;
  textSlot: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const photoWrap = section.querySelector("[data-clinic-photo]");
      if (!photoWrap) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(photoWrap, {
          clipPath: "inset(0% 24% 0% 24% round 999px 999px 24px 24px)",
        });

        gsap.to(photoWrap, {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: photoWrap,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.5,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="clinic"
      ref={sectionRef}
      className="bg-blush py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {textSlot}
        <div data-clinic-photo className="mt-10 will-change-[clip-path]">
          {imageSlot}
        </div>
      </div>
    </section>
  );
}
