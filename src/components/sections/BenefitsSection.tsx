import {
  CheckCircle,
  CoffeeBean,
  Printer,
  Storefront,
  WifiSlash,
} from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { BenefitItem, Dictionary } from "@/lib/i18n/types";

interface BenefitsSectionProps {
  dict: Dictionary;
}

function BenefitIcon({ icon }: { icon: BenefitItem["icon"] }) {
  const props = {
    size: 24,
    weight: "duotone" as const,
    className: "text-[#5EEAD4]",
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "wifiSlash":
      return <WifiSlash {...props} />;
    case "coffeeBean":
      return <CoffeeBean {...props} />;
    case "printer":
      return <Printer {...props} />;
    case "storefront":
      return <Storefront {...props} />;
  }
}

export function BenefitsSection({ dict }: BenefitsSectionProps) {
  const sectionId = dict.locale === "id" ? "fitur" : "features";

  return (
    <section
      id={sectionId}
      aria-labelledby="benefits-heading"
      className="scroll-mt-24 bg-[#000000] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <ScrollReveal className="flex max-w-[680px] flex-col gap-4">
          <p className="caption-3 text-[#5EEAD4]">{dict.benefits.eyebrow}</p>
          <h2 id="benefits-heading" className="heading-3 text-[#FFFFFF]">
            {dict.benefits.heading}
          </h2>
          <p className="body-3 text-[#C4C4C4]">{dict.benefits.subheadline}</p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {dict.benefits.items.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayMs={idx * 60}
              className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F1F1F]"
            >
              <div className="flex flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#313131] bg-[#272727]">
                  <BenefitIcon icon={item.icon} />
                </div>
                <h3 className="heading-6 text-[#FFFFFF]">{item.title}</h3>
                <p className="body-6 text-[#C4C4C4]">{item.description}</p>
              </div>

              {/* A4: Proof directly beside the claim it supports */}
              <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#313131] bg-[#272727] px-3 py-2">
                <CheckCircle
                  size={16}
                  weight="fill"
                  className="shrink-0 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span className="caption-4 text-[#FFFFFF]">
                  {item.proofBadge}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
