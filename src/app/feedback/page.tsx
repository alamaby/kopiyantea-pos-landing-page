import type { Metadata } from "next";
import { FeedbackPageView } from "@/components/pages/FeedbackPageView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("id");

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/feedback",
  title: dict.seo.feedbackTitle,
  description: dict.seo.feedbackDescription,
});

export default function FeedbackPage() {
  return <FeedbackPageView locale="id" />;
}
