"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export function HeroAnimator({
  textSlot,
  imageSlot,
}: {
  textSlot: ReactNode;
  imageSlot: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const markContainer = sectionRef.current?.querySelector("[data-hero-mark]");
    if (!markContainer || markContainer.querySelector("svg")) return;

    fetch("/images/azizi-mark.svg")
      .then((res) => (res.ok ? res.text() : null))
      .then((svgText) => {
        if (svgText && svgText.includes("<svg")) {
          markContainer.innerHTML = svgText;
        }
      })
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const h1Lines = section.querySelectorAll("[data-hero-h1-line]");
      const otherLines = section.querySelectorAll("[data-hero-line]");
      const photoEl = section.querySelector("[data-hero-photo]");
      const markEl = section.querySelector("[data-hero-mark]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();

        if (h1Lines.length > 0) {
          gsap.set(h1Lines, { y: 36, opacity: 0 });
          tl.to(h1Lines, {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.16,
            ease: "power3.out",
          });
        }

        if (otherLines.length > 0) {
          gsap.set(otherLines, { y: 24, opacity: 0 });
          tl.to(
            otherLines,
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.12
          );
        }

        if (photoEl) {
          gsap.set(photoEl, { y: 28, opacity: 0 });
          tl.to(
            photoEl,
            { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
            0.15
          );
        }

        const faceGroup = markEl?.querySelector("#face");
        const butterflyGroup = markEl?.querySelector("#butterfly");

        if (faceGroup) {
          gsap.set(faceGroup, { clipPath: "inset(0 0 100% 0)" });
          tl.to(
            faceGroup,
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 1.0,
              ease: "power2.out",
            },
            0.25
          );
        }

        if (butterflyGroup) {
          gsap.set(butterflyGroup, {
            opacity: 0,
            y: -18,
            scale: 0.75,
            transformOrigin: "center center",
          });
          tl.to(
            butterflyGroup,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "back.out(1.6)",
            },
            1.1
          )
            .to(butterflyGroup, {
              scaleX: 0.35,
              duration: 0.16,
              ease: "power1.inOut",
              yoyo: true,
              repeat: 3,
            });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="bg-blush overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {textSlot}
          {imageSlot}
        </div>
      </div>
    </section>
  );
}
