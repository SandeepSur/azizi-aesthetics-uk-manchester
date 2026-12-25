"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { REVIEWS } from "@/data/reviews";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const scoreEl = scoreRef.current;
      const section = sectionRef.current;
      if (!scoreEl || !section) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: 5.0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            scoreEl.textContent = counter.val.toFixed(1);
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 400);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      data-theme="wine"
      className="bg-wine py-16 sm:py-24 text-cream"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush">
                Reviews
              </p>
              <div className="mt-3 flex items-baseline gap-4">
                <span
                  ref={scoreRef}
                  className="font-serif text-6xl sm:text-7xl leading-none text-cream"
                >
                  {SITE.rating.score}
                </span>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-1" aria-label="5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-blush text-blush"
                      />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-cream/90">
                    from {SITE.rating.count} Google reviews
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Previous review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-blush"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Next review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-blush"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="mt-4 flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((review, index) => (
            <Reveal
              key={review.author}
              delay={Math.min(index, 2) * 0.08}
              className="snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[32%] flex"
            >
              <article className="flex w-full flex-col justify-between rounded-[24px] bg-cream p-7 sm:p-8 text-ink">
                <p className="text-base leading-relaxed text-ink">
                  “{review.text}”
                </p>
                <p className="mt-6 pt-4 text-sm font-semibold text-raspberry">
                  {review.author}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {SITE.rating.googleReviewsUrl && (
          <Reveal delay={0.1}>
            <div className="mt-8">
              <a
                href={SITE.rating.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-blush px-7 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Read all reviews on Google
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
