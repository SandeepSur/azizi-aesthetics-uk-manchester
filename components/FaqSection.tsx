"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { TREATMENTS } from "@/data/services";
import { Reveal } from "@/components/Reveal";

interface FaqTab {
  id: string;
  label: string;
  slug?: string;
  faqs: readonly { question: string; answer: string }[];
}

const FAQ_TABS: FaqTab[] = [
  {
    id: "general",
    label: "General",
    faqs: SITE.faqs,
  },
  ...TREATMENTS.map((treatment) => ({
    id: treatment.slug,
    label: treatment.shortTabName,
    slug: treatment.slug,
    faqs: treatment.faqs,
  })),
];

export function FaqSection() {
  const [activeTabId, setActiveTabId] = useState<string>("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTab =
    FAQ_TABS.find((tab) => tab.id === activeTabId) ?? FAQ_TABS[0];

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
    setOpenIndex(0);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % FAQ_TABS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + FAQ_TABS.length) % FAQ_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = FAQ_TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = FAQ_TABS[nextIndex];
      handleSelectTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="faq" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-raspberry">
            FAQ
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-ink">
            Ask away
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Tabs: swipeable pills on mobile, vertical pills on desktop */}
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="lg:col-span-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FAQ_TABS.map((tab, index) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`faq-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`faq-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-raspberry ${
                      isSelected
                        ? "bg-raspberry text-cream"
                        : "bg-blush/60 text-ink hover:bg-blush"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active FAQ panel */}
            <div
              role="tabpanel"
              id={`faq-panel-${activeTab.id}`}
              aria-labelledby={`faq-tab-${activeTab.id}`}
              className="lg:col-span-8"
            >
              <div className="space-y-3">
                {activeTab.faqs.map((faq, index) => {
                  const isOpen = openIndex === index;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-[24px] bg-blush/45 px-6 py-5 sm:px-7 sm:py-6"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-raspberry"
                      >
                        <span className="font-serif text-xl sm:text-2xl text-ink">
                          {faq.question}
                        </span>
                        <img
                          src="/images/butterfly.svg"
                          alt=""
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-12 scale-110" : "opacity-75"
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-ink/85">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {activeTab.slug && (
                <div className="mt-7">
                  <Link
                    href={`/treatments/${activeTab.slug}`}
                    className="inline-flex items-center rounded-full bg-blush px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-raspberry hover:text-cream"
                  >
                    See this treatment →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
