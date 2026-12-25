import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { AboutAnimator } from "@/components/AboutAnimator";
import { Reveal } from "@/components/Reveal";

export function AboutAdibah() {
  const imageSlot = (
    <div className="lg:col-span-5">
      <div
        data-about-parallax
        className="mx-auto max-w-[400px] will-change-transform"
      >
        <SiteImage
          filename="adibah-portrait.jpg"
          alt="Adibah at Azizi Aesthetics & Laser in Manchester"
          aspectClass="aspect-[3/4]"
          sizes="(max-width: 1024px) 100vw, 400px"
          objectPosition="object-top"
          fallbackBg="blush"
          shape="arch"
        />
      </div>
    </div>
  );

  const textSlot = (
    <div className="lg:col-span-7">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
          {SITE.about.eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-ink">
          {SITE.about.heading}
        </h2>
        <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink/90">
          {SITE.about.text}
        </p>

        <blockquote className="mt-7 max-w-xl rounded-[24px] bg-blush/60 p-6">
          <p className="text-base italic leading-relaxed text-ink">
            “{SITE.about.quote}”
          </p>
          <footer className="mt-2 text-sm font-semibold text-raspberry">
            – {SITE.about.quoteAuthor}
          </footer>
        </blockquote>

        <div className="mt-8">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-raspberry px-8 py-3.5 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
          >
            {SITE.about.buttonText}
          </a>
        </div>
      </Reveal>
    </div>
  );

  return <AboutAnimator imageSlot={imageSlot} textSlot={textSlot} />;
}
