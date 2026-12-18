"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Dictionary } from "@/lib/i18n";

interface FaqSectionProps {
  dict: Dictionary;
}

export function FaqSection({ dict }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 bg-[#000000] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <ScrollReveal className="flex max-w-[680px] flex-col gap-4">
          <p className="caption-3 text-[#5EEAD4]">{dict.faq.eyebrow}</p>
          <h2 id="faq-heading" className="heading-3 text-[#FFFFFF]">
            {dict.faq.heading}
          </h2>
          <p className="body-3 text-[#C4C4C4]">{dict.faq.subheadline}</p>
        </ScrollReveal>

        <div className="mt-12 flex max-w-[800px] flex-col gap-3">
          {dict.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="rounded-2xl border border-[#313131] bg-[#181818] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-4 text-left active:scale-[0.99]"
                  >
                    <span className="title-3 text-[#FFFFFF]">
                      {item.question}
                    </span>
                    <CaretDown
                      size={20}
                      weight="bold"
                      aria-hidden="true"
                      className={`shrink-0 text-[#9B9B9B] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-180 text-[#5EEAD4]" : "rotate-0"
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-6 pt-1"
                >
                  <p className="body-6 text-[#C4C4C4]">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
