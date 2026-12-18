import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { SUPPORT_EMAIL } from "@/lib/env";
import { localizedPath, type Dictionary } from "@/lib/i18n";

interface SiteFooterProps {
  dict: Dictionary;
}

export function SiteFooter({ dict }: SiteFooterProps) {
  const homeHref = localizedPath(dict.locale, "/");

  return (
    <footer className="border-t border-[#313131] bg-[#000000] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="flex flex-col gap-4 md:col-span-2">
            <Link
              href={homeHref}
              className="inline-flex w-fit items-center gap-2 rounded-lg transition-opacity duration-300 hover:opacity-85"
            >
              <Image
                src="/images/app-logo.png"
                alt={dict.brandName}
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg"
              />
              <span className="title-1 text-[#FFFFFF]">{dict.brandName}</span>
            </Link>
            <p className="body-6 max-w-[440px] text-[#9B9B9B]">
              {dict.footer.description}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="title-4 text-[#FFFFFF]">
              {dict.footer.productHeading}
            </h2>
            <ul className="flex flex-col gap-2">
              {dict.nav.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`${homeHref}${item.href}`}
                    className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="title-4 text-[#FFFFFF]">
              {dict.footer.legalHeading}
            </h2>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href={localizedPath(dict.locale, "/privacy")}
                  className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
                >
                  {dict.footer.privacyLabel}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(dict.locale, "/terms")}
                  className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
                >
                  {dict.footer.termsLabel}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(dict.locale, "/account-deletion")}
                  className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
                >
                  {dict.footer.deletionLabel}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(dict.locale, "/feedback")}
                  className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
                >
                  {dict.footer.feedbackLabel}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#313131] pt-6 sm:flex-row sm:items-center">
          <p className="caption-2 text-[#9B9B9B]">
            © 2026 {dict.brandName}. {dict.footer.copyright}
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="caption-1 inline-flex items-center gap-2 text-[#C4C4C4] transition-colors duration-300 hover:text-[#5EEAD4]"
          >
            <EnvelopeSimple size={16} weight="regular" aria-hidden="true" />
            <span>{SUPPORT_EMAIL}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
