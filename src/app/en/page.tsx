import type { Metadata } from "next";
import { LandingPageView } from "@/components/pages/LandingPageView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: dict.seo.homeTitle,
  description: dict.seo.homeDescription,
});

export default function EnglishHomePage() {
  return <LandingPageView locale="en" />;
}
