import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function VisitSection() {
  const showFull = SITE.showFullAddress;
  const mapUrl = showFull
    ? SITE.address.fullMapsEmbedUrl
    : SITE.address.areaMapsEmbedUrl;

  return (
    <section id="contact" className="bg-blush py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-center gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
                Find us
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
                Private home clinic
              </h2>

              <dl className="mt-6 space-y-4 text-sm sm:text-base text-ink">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/65">
                    Location
                  </dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {showFull
                      ? SITE.address.fullAddress
                      : SITE.address.areaLabel}
                  </dd>
                  {!showFull && (
                    <p className="mt-1.5 text-sm text-ink/80">
                      {SITE.address.areaNote}
                    </p>
                  )}
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/65">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={SITE.phoneHref}
                      className="font-semibold text-raspberry underline-offset-4 hover:underline"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-raspberry px-7 py-3.5 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
                >
                  Book a consultation
                </a>
                {showFull && (
                  <a
                    href={SITE.address.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
                  >
                    Get directions
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex">
            <div className="min-h-[340px] lg:min-h-[420px] w-full overflow-hidden rounded-[24px] bg-cream">
              <iframe
                title="Azizi Aesthetics & Laser location map in Plymouth Grove, Manchester M13"
                src={mapUrl}
                className="h-full w-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
