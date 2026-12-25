"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE } from "@/data/site";

interface HeaderProps {
  activePath?: string;
}

export function Header({ activePath = "/" }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="inline-flex items-center gap-3 shrink-0">
          <img
            src="/images/azizi%20logo.jpg"
            alt={SITE.name}
            className="h-11 w-11 rounded-full object-cover shadow-xs"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl sm:text-2xl tracking-tight text-ink">
              Azizi
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-raspberry">
              Aesthetics &amp; Laser
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {SITE.nav.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium text-ink/85 transition-colors hover:text-raspberry ${
                  isActive
                    ? "text-raspberry underline underline-offset-8 decoration-2 decoration-raspberry"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-raspberry px-6 py-2.5 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
          >
            Book a consultation
          </a>
        </div>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-blush"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-cream px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Mobile navigation">
            {SITE.nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-base font-medium text-ink hover:text-raspberry"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-raspberry px-6 py-3 text-sm font-semibold text-cream"
            >
              Book a consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
