import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { FeedbackForm } from "@/components/forms/FeedbackForm";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getPublicGoogleFormUrl } from "@/lib/env";
import { getDictionary, localizedPath, type Locale } from "@/lib/i18n";

interface FeedbackPageViewProps {
  locale: Locale;
}

export function FeedbackPageView({ locale }: FeedbackPageViewProps) {
  const dict = getDictionary(locale);
  const homeHref = localizedPath(locale, "/");
  const publicGoogleFormUrl = getPublicGoogleFormUrl();

  return (
    <div lang={dict.htmlLang} className="flex min-h-screen flex-col">
      <FloatingNav dict={dict} isSubpage />

      <main
        id="main-content"
        className="flex-1 bg-[#000000] px-4 pb-20 pt-24 sm:px-6 md:pb-24"
      >
        <div className="mx-auto max-w-[800px] pt-8">
          <Link
            href={homeHref}
            className="caption-1 inline-flex items-center gap-2 rounded-lg text-[#9B9B9B] transition-colors duration-300 hover:text-[#FFFFFF]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>{dict.footer.backToHome}</span>
          </Link>

          <header className="mt-6 flex flex-col gap-4 border-b border-[#313131] pb-8">
            <p className="caption-3 text-[#5EEAD4]">{dict.feedback.eyebrow}</p>
            <h1 className="heading-2 text-[#FFFFFF]">{dict.feedback.title}</h1>
            <p className="body-3 text-[#C4C4C4]">{dict.feedback.intro}</p>
          </header>

          <div className="mt-8">
            <FeedbackForm
              dict={dict}
              publicGoogleFormUrl={publicGoogleFormUrl}
            />
          </div>
        </div>
      </main>

      <SiteFooter dict={dict} />
    </div>
  );
}
