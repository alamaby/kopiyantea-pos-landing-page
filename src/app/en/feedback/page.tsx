import type { Metadata } from "next";
import { FeedbackPageView } from "@/components/pages/FeedbackPageView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/feedback",
  title: dict.seo.feedbackTitle,
  description: dict.seo.feedbackDescription,
});

export default function EnglishFeedbackPage() {
  return <FeedbackPageView locale="en" />;
}
