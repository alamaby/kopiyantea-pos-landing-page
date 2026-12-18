import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  EnvelopeSimple,
  ShieldWarning,
  Trash,
} from "@phosphor-icons/react/dist/ssr";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SUPPORT_EMAIL } from "@/lib/env";
import { getDictionary, localizedPath, type Locale } from "@/lib/i18n";

interface AccountDeletionPageViewProps {
  locale: Locale;
}

export function AccountDeletionPageView({
  locale,
}: AccountDeletionPageViewProps) {
  const dict = getDictionary(locale);
  const content = dict.accountDeletion;
  const homeHref = localizedPath(locale, "/");
  const feedbackHref = localizedPath(locale, "/feedback");
  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    content.emailSubject
  )}`;

  return (
    <div lang={dict.htmlLang} className="flex min-h-screen flex-col">
      <FloatingNav dict={dict} isSubpage />

      <main
        id="main-content"
        className="flex-1 bg-[#000000] px-4 pb-20 pt-24 sm:px-6 md:pb-24"
      >
        <article className="mx-auto max-w-[800px] pt-8">
          <Link
            href={homeHref}
            className="caption-1 inline-flex items-center gap-2 rounded-lg text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>{dict.footer.backToHome}</span>
          </Link>

          <header className="mt-6 flex flex-col gap-4 border-b border-[#313131] pb-8">
            <p className="caption-3 text-[#5EEAD4]">{content.eyebrow}</p>
            <h1 className="heading-2 text-[#FFFFFF]">{content.title}</h1>
            <p className="caption-2 text-[#9B9B9B]">{content.updatedAt}</p>
            <p className="body-3 text-[#C4C4C4]">{content.intro}</p>
          </header>

          <div className="mt-8 flex flex-col gap-6">
            {/* In-app deletion steps */}
            <section className="flex flex-col gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6">
              <div className="flex items-center gap-2">
                <Trash
                  size={22}
                  weight="duotone"
                  className="shrink-0 text-[#5EEAD4]"
                  aria-hidden="true"
                />
                <h2 className="heading-6 text-[#FFFFFF]">
                  {content.inAppHeading}
                </h2>
              </div>
              <ol className="flex flex-col gap-3">
                {content.inAppSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="font-numeric caption-3 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#313131] bg-[#272727] text-[#5EEAD4]">
                      {idx + 1}
                    </span>
                    <span className="body-6 text-[#C4C4C4]">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Deleted vs anonymized breakdown */}
            <section className="flex flex-col gap-6">
              <h2 className="heading-5 text-[#FFFFFF]">
                {content.dataHeading}
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle
                      size={20}
                      weight="fill"
                      className="shrink-0 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <h3 className="title-2 text-[#FFFFFF]">
                      {content.dataDeletedTitle}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {content.dataDeleted.map((item) => (
                      <li key={item} className="body-6 text-[#C4C4C4]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6">
                  <div className="flex items-center gap-2">
                    <ShieldWarning
                      size={20}
                      weight="fill"
                      className="shrink-0 text-[#FDBA74]"
                      aria-hidden="true"
                    />
                    <h3 className="title-2 text-[#FFFFFF]">
                      {content.dataRetainedTitle}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {content.dataRetained.map((item) => (
                      <li key={item} className="body-6 text-[#C4C4C4]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Web / email fallback request */}
            <section className="flex flex-col gap-4 rounded-2xl border border-[#313131] bg-[#1F1F1F] p-6">
              <h2 className="heading-6 text-[#FFFFFF]">
                {content.webRequestHeading}
              </h2>
              <p className="body-6 text-[#C4C4C4]">{content.webRequestBody}</p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href={mailtoHref} className="btn-primary button-md">
                  <EnvelopeSimple
                    size={18}
                    weight="fill"
                    aria-hidden="true"
                  />
                  <span>{content.webRequestButton}</span>
                </a>
                <Link
                  href={feedbackHref}
                  className="caption-1 text-[#5EEAD4] transition-opacity duration-300 hover:opacity-80"
                >
                  {content.feedbackLinkLabel}
                </Link>
              </div>
            </section>
          </div>
        </article>
      </main>

      <SiteFooter dict={dict} />
    </div>
  );
}
