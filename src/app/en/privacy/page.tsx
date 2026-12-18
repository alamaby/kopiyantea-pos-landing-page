import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/pages/LegalDocumentView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/privacy",
  title: dict.seo.privacyTitle,
  description: dict.seo.privacyDescription,
});

export default function EnglishPrivacyPage() {
  return (
    <LegalDocumentView
      locale="en"
      eyebrow={dict.privacy.eyebrow}
      title={dict.privacy.title}
      updatedAt={dict.privacy.updatedAt}
      intro={dict.privacy.intro}
      sections={dict.privacy.sections}
    />
  );
}
