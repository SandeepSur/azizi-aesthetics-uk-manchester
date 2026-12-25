import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function HowItWorks() {
  return (
    <section className="bg-blush py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
            Your visit
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-ink">
            How it works
          </h2>
        </Reveal>

        <ol className="mt-12 space-y-6 pb-8">
          {SITE.steps.map((step, index) => (
            <li
              key={step.number}
              style={{ top: `${5.5 + index * 1.25}rem` }}
              className="sticky rounded-[24px] bg-cream p-7 sm:p-10 shadow-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-3xl sm:text-4xl text-raspberry">
                    {step.number}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                    {step.title}
                  </h3>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-ink/90 sm:max-w-md sm:text-right">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
