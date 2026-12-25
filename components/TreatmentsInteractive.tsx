"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { TreatmentItem } from "@/data/services";
import { Reveal } from "@/components/Reveal";

interface TreatmentsInteractiveProps {
  treatments: TreatmentItem[];
  desktopImages: ReactNode[];
  mobileImages: ReactNode[];
}

export function TreatmentsInteractive({
  treatments,
  desktopImages,
  mobileImages,
}: TreatmentsInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="treatments" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
            Treatments
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-5xl text-ink">
            What would you like to feel better about?
          </h2>
        </Reveal>

        {/* Desktop: 7 treatment rows on left, one arch image on right */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
          <ul className="lg:col-span-7 divide-y divide-blush">
            {treatments.map((treatment, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={treatment.slug}>
                  <Link
                    href={`/treatments/${treatment.slug}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className={`group flex items-center justify-between gap-6 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raspberry ${
                      isActive ? "text-raspberry" : "text-ink"
                    }`}
                  >
                    <div>
                      <h3 className="font-serif text-2xl xl:text-3xl transition-transform duration-300 group-hover:translate-x-1">
                        {treatment.name}
                      </h3>
                      <p className="mt-1 text-sm text-ink/75">
                        {treatment.cardLine}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-raspberry group-hover:underline underline-offset-4">
                      Know more →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[400px] aspect-[4/5]">
              {desktopImages.map((imageNode, index) => (
                <div
                  key={treatments[index].slug}
                  aria-hidden={index !== activeIndex}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    index === activeIndex
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  {imageNode}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: normal image cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
          {treatments.map((treatment, index) => (
            <Reveal
              key={treatment.slug}
              delay={Math.min(index, 2) * 0.08}
              className="flex"
            >
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex w-full flex-col rounded-[24px] bg-blush/45 p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-[24px]">
                  {mobileImages[index]}
                </div>
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-ink">
                      {treatment.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      {treatment.cardLine}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/70">
                      {treatment.price}
                    </span>
                    <span className="text-sm font-semibold text-raspberry group-hover:underline underline-offset-4">
                      Know more →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
