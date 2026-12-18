import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Dictionary } from "@/lib/i18n";

interface HowItWorksSectionProps {
  dict: Dictionary;
}

export function HowItWorksSection({ dict }: HowItWorksSectionProps) {
  const sectionId = dict.locale === "id" ? "cara-kerja" : "how-it-works";

  return (
    <section
      id={sectionId}
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 bg-[#000000] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <ScrollReveal className="flex max-w-[680px] flex-col gap-4">
          <p className="caption-3 text-[#5EEAD4]">
            {dict.howItWorks.eyebrow}
          </p>
          <h2 id="how-it-works-heading" className="heading-3 text-[#FFFFFF]">
            {dict.howItWorks.heading}
          </h2>
          <p className="body-3 text-[#C4C4C4]">
            {dict.howItWorks.subheadline}
          </p>
        </ScrollReveal>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {dict.howItWorks.steps.map((step, idx) => (
            <ScrollReveal
              key={step.number}
              delayMs={idx * 80}
              className="flex h-full flex-col gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6"
            >
              <span className="font-numeric caption-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#313131] bg-[#272727] text-[#5EEAD4]">
                {step.number}
              </span>
              <h3 className="heading-6 text-[#FFFFFF]">{step.title}</h3>
              <p className="body-6 text-[#C4C4C4]">{step.description}</p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
