import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Dictionary } from "@/lib/i18n";

interface ProblemSectionProps {
  dict: Dictionary;
}

export function ProblemSection({ dict }: ProblemSectionProps) {
  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-[#181818] px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-[1120px]">
        <ScrollReveal className="flex max-w-[680px] flex-col gap-4">
          <p className="caption-3 text-[#5EEAD4]">{dict.problem.eyebrow}</p>
          <h2 id="problem-heading" className="heading-3 text-[#FFFFFF]">
            {dict.problem.heading}
          </h2>
          <p className="body-3 text-[#C4C4C4]">{dict.problem.description}</p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScrollReveal className="rounded-2xl border border-[#313131] bg-[#1F1F1F] p-6">
            <div className="flex items-center gap-2">
              <WarningCircle
                size={22}
                weight="fill"
                className="shrink-0 text-[#EA580C]"
                aria-hidden="true"
              />
              <h3 className="title-1 text-[#FFFFFF]">
                {dict.problem.painsTitle}
              </h3>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {dict.problem.pains.map((pain) => (
                <li key={pain} className="flex items-start gap-3">
                  <WarningCircle
                    size={18}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-[#FDBA74]"
                    aria-hidden="true"
                  />
                  <span className="body-6 text-[#C4C4C4]">{pain}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal
            delayMs={80}
            className="rounded-2xl border border-[#313131] bg-[#1F1F1F] p-6"
          >
            <div className="flex items-center gap-2">
              <CheckCircle
                size={22}
                weight="fill"
                className="shrink-0 text-[#38BDF8]"
                aria-hidden="true"
              />
              <h3 className="title-1 text-[#FFFFFF]">
                {dict.problem.solutionsTitle}
              </h3>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {dict.problem.solutions.map((solution) => (
                <li key={solution} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span className="body-5 text-[#FFFFFF]">{solution}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
