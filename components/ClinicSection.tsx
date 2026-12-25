import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { Reveal } from "@/components/Reveal";
import { ClinicAnimator } from "@/components/ClinicAnimator";

export function ClinicSection() {
  const textSlot = (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
          {SITE.clinic.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-ink">
          {SITE.clinic.heading}
        </h2>

        <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SITE.clinic.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-3 text-base font-medium text-ink"
            >
              <img
                src="/images/butterfly.svg"
                alt=""
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-6">
        <blockquote className="rounded-[24px] bg-cream p-6 sm:p-8">
          <p className="text-base sm:text-lg italic leading-relaxed text-ink">
            “{SITE.clinic.quote}”
          </p>
          <footer className="mt-3 text-sm font-semibold text-raspberry">
            – {SITE.clinic.quoteAuthor}
          </footer>
        </blockquote>
      </Reveal>
    </div>
  );

  const imageSlot = (
    <SiteImage
      filename="treatment-room.jpg"
      alt="Private 1:1 treatment room at Azizi Aesthetics & Laser in Manchester"
      aspectClass="aspect-[3/2]"
      sizes="(max-width: 1280px) 100vw, 1200px"
      fallbackBg="cream"
      shape="rounded"
    />
  );

  return <ClinicAnimator textSlot={textSlot} imageSlot={imageSlot} />;
}
