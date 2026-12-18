import Image from "next/image";
import { CheckCircle, Info, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Dictionary } from "@/lib/i18n";

interface ProductProofAndPlansSectionProps {
  dict: Dictionary;
}

export function ProductProofAndPlansSection({
  dict,
}: ProductProofAndPlansSectionProps) {
  const plansId = dict.locale === "id" ? "paket" : "plans";

  return (
    <section
      aria-labelledby="proof-heading"
      className="bg-[#181818] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* Real product screenshots — no fabricated testimonials */}
        <ScrollReveal className="flex max-w-[680px] flex-col gap-4">
          <p className="caption-3 text-[#5EEAD4]">{dict.proof.eyebrow}</p>
          <h2 id="proof-heading" className="heading-3 text-[#FFFFFF]">
            {dict.proof.heading}
          </h2>
          <p className="body-3 text-[#C4C4C4]">{dict.proof.subheadline}</p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.proof.screenshots.map((shot, idx) => (
            <ScrollReveal
              key={shot.id}
              delayMs={idx * 60}
              className="flex flex-col gap-4 rounded-3xl border border-[#313131] bg-[#1F1F1F] p-3"
            >
              {/* Nested radius B3: outer 24px (rounded-3xl) - gap 12px (p-3) = 12px (rounded-xl) */}
              <div className="overflow-hidden rounded-xl bg-[#272727]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1080}
                  height={1920}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-1 px-1 pb-1">
                <h3 className="title-3 text-[#FFFFFF]">{shot.title}</h3>
                <p className="caption-2 text-[#9B9B9B]">{shot.caption}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Transparent 3-tier plans (informational, verified against KopiyanteaPOS entitlements) */}
        <div id={plansId} className="mt-20 scroll-mt-24 md:mt-24">
          <ScrollReveal className="flex max-w-[680px] flex-col gap-4">
            <p className="caption-3 text-[#5EEAD4]">
              {dict.proof.plansEyebrow}
            </p>
            <h2 className="heading-3 text-[#FFFFFF]">
              {dict.proof.plansHeading}
            </h2>
            <p className="body-3 text-[#C4C4C4]">
              {dict.proof.plansSubheadline}
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {dict.proof.plans.map((plan, idx) => (
              <ScrollReveal
                key={plan.id}
                delayMs={idx * 80}
                className={`flex h-full flex-col justify-between gap-6 rounded-2xl p-6 ${
                  plan.highlighted
                    ? "border border-[#0F766E] bg-[#1F1F1F]"
                    : "border border-[#313131] bg-[#1F1F1F]"
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="heading-5 text-[#FFFFFF]">{plan.name}</h3>
                    {plan.badge && (
                      <span className="caption-3 inline-flex items-center gap-1 rounded-full border border-[#0F766E] bg-[#272727] px-3 py-1 text-[#5EEAD4]">
                        <Sparkle
                          size={14}
                          weight="fill"
                          aria-hidden="true"
                        />
                        <span>{plan.badge}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-numeric heading-3 text-[#FFFFFF]">
                      {plan.price}
                    </span>
                    <span className="caption-2 text-[#9B9B9B]">
                      {plan.period}
                    </span>
                  </div>

                  <p className="body-6 text-[#C4C4C4]">{plan.summary}</p>
                </div>

                <ul className="flex flex-col gap-3 border-t border-[#313131] pt-6">
                  {plan.limits.map((limit) => (
                    <li key={limit} className="flex items-start gap-2">
                      <CheckCircle
                        size={18}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span className="body-6 text-[#FFFFFF]">{limit}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2">
            <Info
              size={18}
              weight="regular"
              className="mt-0.5 shrink-0 text-[#9B9B9B]"
              aria-hidden="true"
            />
            <p className="caption-2 text-[#9B9B9B]">{dict.proof.trialNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
