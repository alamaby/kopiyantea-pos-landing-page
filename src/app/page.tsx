import type { Metadata } from "next";
import { LandingPageView } from "@/components/pages/LandingPageView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("id");

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/",
  title: dict.seo.homeTitle,
  description: dict.seo.homeDescription,
});

export default function HomePage() {
  return <LandingPageView locale="id" />;
}
