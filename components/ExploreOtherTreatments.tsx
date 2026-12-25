import Link from "next/link";
import { TREATMENTS } from "@/data/services";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

export function ExploreOtherTreatments({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const others = TREATMENTS.filter((item) => item.slug !== currentSlug).slice(
    0,
    3
  );

  return (
    <section className="bg-blush py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
            More treatments
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
            Explore other treatments
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((treatment, index) => (
            <Reveal
              key={treatment.slug}
              delay={Math.min(index, 2) * 0.08}
              className="flex"
            >
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex w-full flex-col rounded-[24px] bg-cream p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-[24px]">
                  <SiteImage
                    filename={treatment.image}
                    alt={treatment.alt}
                    aspectClass="aspect-square"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackBg="blush"
                    shape="rounded"
                  />
                </div>
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-ink">
                      {treatment.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/85">
                      {treatment.cardLine}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 pt-3">
                    <span className="text-sm font-semibold text-ink/75">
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
