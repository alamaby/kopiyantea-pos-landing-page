import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getDictionary, localizedPath, type Locale } from "@/lib/i18n";
import type { LegalSection } from "@/lib/i18n/types";

interface LegalDocumentViewProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalDocumentView({
  locale,
  eyebrow,
  title,
  updatedAt,
  intro,
  sections,
}: LegalDocumentViewProps) {
  const dict = getDictionary(locale);
  const homeHref = localizedPath(locale, "/");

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
            <p className="caption-3 text-[#5EEAD4]">{eyebrow}</p>
            <h1 className="heading-2 text-[#FFFFFF]">{title}</h1>
            <p className="caption-2 text-[#9B9B9B]">{updatedAt}</p>
            <p className="body-3 text-[#C4C4C4]">{intro}</p>
          </header>

          <div className="mt-8 flex flex-col gap-6">
            {sections.map((section) => (
              <section
                key={section.heading}
                className="flex flex-col gap-4 rounded-2xl border border-[#313131] bg-[#181818] p-6"
              >
                <h2 className="heading-6 text-[#FFFFFF]">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="body-6 text-[#C4C4C4]">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="flex flex-col gap-2 pl-4">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="body-6 list-disc text-[#C4C4C4] marker:text-[#5EEAD4]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>

      <SiteFooter dict={dict} />
    </div>
  );
}
