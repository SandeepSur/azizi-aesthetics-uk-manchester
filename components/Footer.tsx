import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function Footer() {
  const locationDisplay = SITE.showFullAddress
    ? SITE.address.fullAddress
    : SITE.address.areaLabel;

  return (
    <>
      <footer
        data-theme="wine"
        className="bg-wine text-cream py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link href="/" className="inline-flex items-center gap-3.5">
                <img
                  src="/images/azizi%20logo.jpg"
                  alt={SITE.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-blush/40"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-2xl tracking-tight text-cream">
                    Azizi
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-blush">
                    Aesthetics &amp; Laser
                  </span>
                </div>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/85">
                {SITE.tagline}
              </p>
              <div className="mt-5 space-y-1.5 text-sm text-cream/90">
                <p>{locationDisplay}</p>
                <p>
                  <a href={SITE.phoneHref} className="hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <nav className="md:col-span-4" aria-label="Footer navigation">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush">
                Navigation
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                {SITE.nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-cream/90 transition-opacity hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-3 text-sm text-cream/90">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush">
                Appointments
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream/85">
                Early morning, late night and weekend 1:1 appointments available.
              </p>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-blush px-6 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Book a consultation
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 pt-6 text-xs text-cream/75 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
            </p>
            <p>{SITE.footer.note}</p>
          </div>
        </div>
      </footer>

      {/* Mobile-only sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 bg-cream/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-blush px-4 py-2.5 text-sm font-semibold text-ink"
        >
          <Phone className="h-4 w-4" strokeWidth={2} />
          Call
        </a>
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-raspberry px-4 py-2.5 text-sm font-semibold text-cream"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2} />
          Book
        </a>
      </div>
    </>
  );
}
