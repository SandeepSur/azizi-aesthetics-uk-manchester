import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function FinalCta({ heading }: { heading?: string }) {
  return (
    <section
      data-theme="wine"
      className="bg-wine py-16 sm:py-24 text-cream"
    >
      <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-script text-[28px] sm:text-[36px] leading-snug text-blush">
          {SITE.finalCta.scriptLine}
        </p>

        <h2
          id="final-cta-heading"
          className="mt-2 inline-block font-serif text-4xl sm:text-5xl text-cream"
        >
          {heading ?? SITE.finalCta.heading}
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-blush px-8 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            {SITE.finalCta.primaryCta}
          </a>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center justify-center rounded-full bg-cream/15 px-8 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/25"
          >
            {SITE.finalCta.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
