import { BEFORE_YOU_BOOK, type TreatmentItem } from "@/data/services";
import { REVIEWS } from "@/data/reviews";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { HowItWorks } from "@/components/HowItWorks";
import { TreatmentFaq } from "@/components/TreatmentFaq";
import { ExploreOtherTreatments } from "@/components/ExploreOtherTreatments";
import { FinalCta } from "@/components/FinalCta";

export function TreatmentPageTemplate({
  treatment,
}: {
  treatment: TreatmentItem;
}) {
  const categoryMatches = REVIEWS.filter((review) =>
    review.categories.includes(treatment.category)
  );
  const generalFill = REVIEWS.filter(
    (review) =>
      review.categories.includes("general") && !categoryMatches.includes(review)
  );
  const matchingReviews = [...categoryMatches, ...generalFill].slice(0, 2);

  const howToBookFaq = SITE.faqs.find(
    (faq) => faq.question === "How do I book?"
  );
  const combinedFaqs = [
    ...treatment.faqs,
    ...(howToBookFaq ? [howToBookFaq] : []),
  ];

  const beforeYouBookText = BEFORE_YOU_BOOK[treatment.category];
  const whatsappHref = SITE.getTreatmentWhatsappHref(treatment.name);

  return (
    <>
      {/* 1. Hero */}
      <section className="bg-blush text-ink">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
                Azizi Aesthetics &amp; Laser · Manchester
              </p>

              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-ink">
                {treatment.name}
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-ink/90">
                {treatment.cardLine}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-semibold">
                <span className="rounded-full bg-cream px-4 py-1.5 text-raspberry">
                  {treatment.price}
                </span>
              </div>

              <div className="mt-8">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-raspberry px-8 py-3.5 text-sm font-semibold text-cream transition-opacity hover:opacity-90"
                >
                  Book a consultation
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[400px]">
                <SiteImage
                  filename={treatment.image}
                  alt={treatment.alt}
                  aspectClass="aspect-square"
                  sizes="(max-width: 1024px) 100vw, 400px"
                  priority
                  fallbackBg="cream"
                  shape="rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What it is */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
              The treatment
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
              What it is
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink/90">
              {treatment.about}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. How it works */}
      <HowItWorks />

      {/* 4. Before you book */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="rounded-[24px] bg-blush/55 p-7 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
                Important information
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
                Before you book
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink/90">
                {beforeYouBookText}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. 2 matching reviews */}
      <section
        data-theme="wine"
        className="bg-wine py-16 sm:py-20 text-cream"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blush">
              Client feedback
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-cream">
              {SITE.rating.label}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {matchingReviews.map((review, index) => (
              <Reveal key={review.author} delay={index * 0.08} className="flex">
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
        </div>
      </section>

      {/* 6. Treatment FAQs + How do I book? */}
      <TreatmentFaq items={combinedFaqs} />

      {/* 7. 3 other treatments */}
      <ExploreOtherTreatments currentSlug={treatment.slug} />

      {/* 8. Final CTA */}
      <FinalCta />
    </>
  );
}
