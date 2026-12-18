import type { Metadata } from "next";
import { AccountDeletionPageView } from "@/components/pages/AccountDeletionPageView";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const dict = getDictionary("id");

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  path: "/account-deletion",
  title: dict.seo.deletionTitle,
  description: dict.seo.deletionDescription,
});

export default function AccountDeletionPage() {
  return <AccountDeletionPageView locale="id" />;
}
