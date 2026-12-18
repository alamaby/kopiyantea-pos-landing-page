import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/pages/LegalDocumentView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/terms",
  title: dict.seo.termsTitle,
  description: dict.seo.termsDescription,
});

export default function EnglishTermsPage() {
  return (
    <LegalDocumentView
      locale="en"
      eyebrow={dict.terms.eyebrow}
      title={dict.terms.title}
      updatedAt={dict.terms.updatedAt}
      intro={dict.terms.intro}
      sections={dict.terms.sections}
    />
  );
}
