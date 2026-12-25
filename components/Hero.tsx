import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { HeroAnimator } from "@/components/HeroAnimator";

export function Hero() {
  const markPath = path.join(
    process.cwd(),
    "public",
    "images",
    "azizi-mark.svg"
  );
  const markSvg = fs.existsSync(markPath)
    ? fs.readFileSync(markPath, "utf8")
    : null;

  const textSlot = (
    <div className="lg:col-span-6">
      <p
        data-hero-line
        className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-ink/75"
      >
        {SITE.hero.eyebrow}
      </p>

      <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[50px] leading-[1.08] tracking-tight text-ink">
        <span data-hero-h1-line className="block">
          {SITE.hero.h1Line1}
        </span>
        <span data-hero-h1-line className="mt-1.5 block text-raspberry">
          {SITE.hero.h1Line2}
        </span>
      </h1>

      <p
        data-hero-line
        className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-ink/90"
      >
        {SITE.hero.sub}
      </p>

      <div
        data-hero-line
        className="mt-6 flex flex-wrap items-center gap-3.5"
      >
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-raspberry px-7 py-3.5 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
        >
          {SITE.hero.primaryCta}
        </a>
        <Link
          href="#treatments"
          className="inline-flex items-center justify-center rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
        >
          {SITE.hero.secondaryCta}
        </Link>
      </div>

      <p
        data-hero-line
        className="mt-5 text-sm font-semibold text-ink/85"
      >
        {SITE.hero.ratingNote}
      </p>
    </div>
  );

  const imageSlot = (
    <div className="lg:col-span-6 flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[390px]">
        <div data-hero-photo className="will-change-transform">
          <SiteImage
            filename="hero-azizi.jpg"
            alt="Private 1:1 skin, laser and lash treatments at Azizi Aesthetics & Laser in Manchester"
            aspectClass="aspect-[4/5]"
            sizes="(max-width: 1024px) 90vw, 390px"
            priority
            fallbackBg="cream"
            shape="arch"
          />
        </div>

        <div
          data-hero-mark
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 sm:-left-14 top-8 w-36 sm:w-48 lg:w-52 [&>svg]:h-auto [&>svg]:w-full"
          dangerouslySetInnerHTML={
            markSvg ? { __html: markSvg } : undefined
          }
        >
          {!markSvg ? (
            <img
              src="/images/azizi-mark.svg"
              alt=""
              className="h-auto w-full"
            />
          ) : null}
        </div>
      </div>
    </div>
  );

  return <HeroAnimator textSlot={textSlot} imageSlot={imageSlot} />;
}
