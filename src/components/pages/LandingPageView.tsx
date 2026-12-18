import { FloatingNav } from "@/components/layout/FloatingNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { ProductProofAndPlansSection } from "@/components/sections/ProductProofAndPlansSection";
import { TaglineRevealSection } from "@/components/sections/TaglineRevealSection";
import { publicEnv } from "@/lib/env";
import { getDictionary, localizedPath, type Locale } from "@/lib/i18n";

interface LandingPageViewProps {
  locale: Locale;
}

export function LandingPageView({ locale }: LandingPageViewProps) {
  const dict = getDictionary(locale);
  const canonicalUrl = `${publicEnv.NEXT_PUBLIC_SITE_URL}${localizedPath(locale, "/")}`;

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: dict.brandName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android",
    url: canonicalUrl,
    downloadUrl: publicEnv.NEXT_PUBLIC_PLAY_STORE_URL,
    description: dict.seo.homeDescription,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: locale === "id" ? "IDR" : "USD",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div lang={dict.htmlLang} className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <FloatingNav dict={dict} />

      <main id="main-content" className="flex-1">
        <HeroSection dict={dict} />
        <ProblemSection dict={dict} />
        <BenefitsSection dict={dict} />
        <TaglineRevealSection dict={dict} />
        <HowItWorksSection dict={dict} />
        <ProductProofAndPlansSection dict={dict} />
        <FaqSection dict={dict} />
        <FinalCtaSection dict={dict} />
      </main>

      <SiteFooter dict={dict} />
    </div>
  );
}
