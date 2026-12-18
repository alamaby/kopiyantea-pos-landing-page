import Image from "next/image";
import {
  GooglePlayLogo,
  ShieldCheck,
  WifiSlash,
} from "@phosphor-icons/react/dist/ssr";
import { publicEnv } from "@/lib/env";
import type { Dictionary } from "@/lib/i18n";

interface HeroSectionProps {
  dict: Dictionary;
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[#000000] px-4 pb-16 pt-24 sm:px-6 md:pb-24 md:pt-24"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-12 pt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        {/* Copy column — heading and subheading capped strictly at 680px per B5 */}
        <div className="flex w-full max-w-[680px] flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#313131] bg-[#181818] px-3 py-1">
            <WifiSlash
              size={16}
              weight="bold"
              className="shrink-0 text-[#5EEAD4]"
              aria-hidden="true"
            />
            <span className="caption-3 text-[#C4C4C4]">
              {dict.hero.eyebrow}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="heading-1 hero-heading-gradient max-w-[680px]"
          >
            <span className="block">{dict.hero.headlineLine1}</span>
            <span className="block">{dict.hero.headlineLine2}</span>
          </h1>

          <p className="body-3 max-w-[680px] text-[#C4C4C4]">
            {dict.hero.subheadline}
          </p>

          {/* Single Primary CTA above the fold per A4 — no competing CTAs */}
          <div className="flex w-full flex-col items-start gap-4 pt-2">
            <a
              href={publicEnv.NEXT_PUBLIC_PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary button-md w-full sm:w-auto"
            >
              <GooglePlayLogo size={20} weight="fill" aria-hidden="true" />
              <span>{dict.hero.primaryCta}</span>
            </a>

            <div className="flex items-start gap-2">
              <ShieldCheck
                size={18}
                weight="fill"
                className="mt-0.5 shrink-0 text-[#38BDF8]"
                aria-hidden="true"
              />
              <p className="caption-2 text-[#9B9B9B]">{dict.hero.proofLine}</p>
            </div>
          </div>
        </div>

        {/* Product screenshot visual — nested radius B3: outer 24px (rounded-3xl), gap 8px (p-2) -> inner 16px (rounded-2xl) */}
        <div className="flex w-full max-w-[320px] shrink-0 flex-col items-center gap-3 sm:max-w-[340px]">
          <div className="w-full rounded-3xl border border-[#313131] bg-[#181818] p-2">
            <div className="overflow-hidden rounded-2xl bg-[#000000]">
              <Image
                src="/images/screenshots/pos-cashier.png"
                alt={dict.hero.screenshotAlt}
                width={1080}
                height={1920}
                priority
                sizes="(max-width: 640px) 320px, 340px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#313131] bg-[#181818] px-3 py-1">
            <span
              className="h-2 w-2 rounded-full bg-[#38BDF8]"
              aria-hidden="true"
            />
            <span className="caption-4 text-[#C4C4C4]">
              {dict.hero.statusBadge}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
