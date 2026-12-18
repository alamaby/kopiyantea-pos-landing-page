import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/pages/LegalDocumentView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("id");

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/privacy",
  title: dict.seo.privacyTitle,
  description: dict.seo.privacyDescription,
});

export default function PrivacyPage() {
  return (
    <LegalDocumentView
      locale="id"
      eyebrow={dict.privacy.eyebrow}
      title={dict.privacy.title}
      updatedAt={dict.privacy.updatedAt}
      intro={dict.privacy.intro}
      sections={dict.privacy.sections}
    />
  );
}
