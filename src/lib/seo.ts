import type { Metadata } from "next";
import { publicEnv } from "./env";
import { localizedPath, type Locale } from "./i18n";

interface PageMetadataInput {
  locale: Locale;
  path: "/" | "/privacy" | "/terms" | "/account-deletion" | "/feedback";
  title: string;
  description: string;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  const baseUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const idUrl = `${baseUrl}${localizedPath("id", path)}`;
  const enUrl = `${baseUrl}${localizedPath("en", path)}`;
  const canonicalUrl = locale === "en" ? enUrl : idUrl;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "id-ID": idUrl,
        "en-US": enUrl,
        "x-default": idUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "id_ID",
      alternateLocale: locale === "en" ? "id_ID" : "en_US",
      url: canonicalUrl,
      siteName: "KopiyanteaPOS",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
