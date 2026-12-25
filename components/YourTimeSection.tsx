"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function YourTimeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const sun = sunRef.current;
      const moon = moonRef.current;
      if (!section) return;

      const styles = getComputedStyle(document.documentElement);
      const blushColor = styles.getPropertyValue("--color-blush").trim();
      const raspberryColor = styles
        .getPropertyValue("--color-raspberry")
        .trim();
      const wineColor = styles.getPropertyValue("--color-wine").trim();
      const inkColor = styles.getPropertyValue("--color-ink").trim();
      const creamColor = styles.getPropertyValue("--color-cream").trim();

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const textTargets = section.querySelectorAll("[data-yt-text]");

          gsap.set(section, { backgroundColor: blushColor });
          gsap.set(textTargets, { color: inkColor });
          if (sun) gsap.set(sun, { y: 0, opacity: 0.9 });
          if (moon) gsap.set(moon, { y: 120, opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=1500",
              pin: true,
              scrub: 0.6,
              onUpdate: (self) => {
                const p = self.progress;
                if (p < 0.33) setActiveIndex(0);
                else if (p < 0.67) setActiveIndex(1);
                else setActiveIndex(2);
              },
            },
          });

          tl.to(
            section,
            { backgroundColor: raspberryColor, duration: 0.5, ease: "none" },
            0
          )
            .to(
              section,
              { backgroundColor: wineColor, duration: 0.5, ease: "none" },
              0.5
            )
            .to(
              textTargets,
              { color: creamColor, duration: 0.25, ease: "none" },
              0.2
            );

          if (sun) {
            tl.to(
              sun,
              { y: 140, opacity: 0, duration: 0.5, ease: "power1.in" },
              0
            );
          }

          if (moon) {
            tl.to(
              moon,
              { y: 0, opacity: 0.9, duration: 0.55, ease: "power1.out" },
              0.45
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const mobileCardColors = [
    "bg-blush text-ink",
    "bg-raspberry text-cream",
    "bg-wine text-cream",
  ];

  return (
    <section
      id="your-time"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream lg:bg-blush py-16 sm:py-24 lg:min-h-screen lg:flex lg:items-center"
    >
      {/* Desktop celestial indicators (sun drops, moon rises) */}
      <div
        ref={sunRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-12 top-14 text-raspberry/35"
      >
        <svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="44" cy="44" r="20" fill="currentColor" />
          <circle
            cx="44"
            cy="44"
            r="32"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      <div
        ref={moonRef}
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-12 top-14 text-blush/50 opacity-0"
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M52 16C36.5 19.5 26 34.5 29.5 50C32.2 61.8 42.3 70.2 54 71.5C41.2 74.8 27.6 68.5 22 56.2C15.8 42.5 21.8 26.3 35.5 20.1C41 17.6 46.7 16.3 52 16Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p
            data-yt-text
            className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry lg:text-ink/80"
          >
            {SITE.yourTime.eyebrow}
          </p>
          <h2
            data-yt-text
            className="mt-3 font-serif text-3xl sm:text-5xl text-ink"
          >
            {SITE.yourTime.heading}
          </h2>
        </div>

        {/* Desktop choices: cream cards with active highlight */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-3 lg:gap-6">
          {SITE.yourTime.choices.map((choice, index) => {
            const isActive = index === activeIndex;
            return (
              <a
                key={choice.id}
                href={choice.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col justify-between rounded-[24px] bg-cream p-8 text-ink transition-all duration-300 ${
                  isActive
                    ? "scale-[1.03] shadow-lg opacity-100"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-raspberry">
                    {choice.subtitle}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl text-ink">
                    {choice.title}
                  </h3>
                </div>
                <span className="mt-8 inline-flex items-center text-sm font-semibold text-raspberry group-hover:underline underline-offset-4">
                  Message on WhatsApp →
                </span>
              </a>
            );
          })}
        </div>

        {/* Mobile choices: stacked cards in blush, raspberry, and wine */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:hidden">
          {SITE.yourTime.choices.map((choice, index) => (
            <a
              key={choice.id}
              href={choice.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col justify-between rounded-[24px] p-7 ${mobileCardColors[index]}`}
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] opacity-85">
                  {choice.subtitle}
                </span>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl">
                  {choice.title}
                </h3>
              </div>
              <span className="mt-6 inline-flex items-center text-sm font-semibold underline underline-offset-4">
                Message on WhatsApp →
              </span>
            </a>
          ))}
        </div>

        <div className="mt-9 space-y-2">
          <p
            data-yt-text
            className="text-base sm:text-lg font-medium text-ink"
          >
            {SITE.yourTime.note}
          </p>
          <p
            data-yt-text
            className="font-script text-[28px] sm:text-[34px] leading-snug text-raspberry lg:text-ink"
          >
            {SITE.yourTime.scriptLine}
          </p>
        </div>
      </div>
    </section>
  );
}
