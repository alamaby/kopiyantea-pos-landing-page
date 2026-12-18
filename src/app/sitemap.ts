import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";
import { localizedPath } from "@/lib/i18n";

const ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/privacy", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/terms", priority: 0.6, changeFrequency: "monthly" as const },
  {
    path: "/account-deletion",
    priority: 0.6,
    changeFrequency: "monthly" as const,
  },
  { path: "/feedback", priority: 0.7, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = publicEnv.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const lastModified = new Date("2026-12-18T00:00:00.000Z");

  return ROUTES.flatMap((route) => {
    const idUrl = `${baseUrl}${localizedPath("id", route.path)}`;
    const enUrl = `${baseUrl}${localizedPath("en", route.path)}`;
    const alternates = {
      languages: {
        "id-ID": idUrl,
        "en-US": enUrl,
      },
    };

    return [
      {
        url: idUrl,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      },
      {
        url: enUrl,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      },
    ];
  });
}
