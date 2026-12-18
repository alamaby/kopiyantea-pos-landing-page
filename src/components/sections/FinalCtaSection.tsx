import { CheckCircle, GooglePlayLogo } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { publicEnv } from "@/lib/env";
import type { Dictionary } from "@/lib/i18n";

interface FinalCtaSectionProps {
  dict: Dictionary;
}

export function FinalCtaSection({ dict }: FinalCtaSectionProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#131209] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <ScrollReveal className="flex flex-col items-start gap-6 rounded-3xl border border-[#313131] bg-[#181818] p-8 md:p-12">
          <p className="caption-3 text-[#5EEAD4]">{dict.finalCta.eyebrow}</p>
          <h2
            id="final-cta-heading"
            className="heading-2 max-w-[680px] text-[#FFFFFF]"
          >
            {dict.finalCta.heading}
          </h2>
          <p className="body-3 max-w-[680px] text-[#C4C4C4]">
            {dict.finalCta.subheadline}
          </p>

          {/* A2 #12: Final CTA identical to Hero */}
          <div className="pt-2">
            <a
              href={publicEnv.NEXT_PUBLIC_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary button-md w-full sm:w-auto"
            >
              <GooglePlayLogo size={20} weight="fill" aria-hidden="true" />
              <span>{dict.finalCta.primaryCta}</span>
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
            {dict.finalCta.riskReversal.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle
                  size={18}
                  weight="fill"
                  className="shrink-0 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span className="caption-1 text-[#C4C4C4]">{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
