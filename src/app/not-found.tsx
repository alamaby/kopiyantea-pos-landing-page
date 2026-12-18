import Link from "next/link";
import { ArrowLeft, Compass } from "@phosphor-icons/react/dist/ssr";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getDictionary } from "@/lib/i18n";

export default function NotFoundPage() {
  const dictId = getDictionary("id");
  const dictEn = getDictionary("en");

  return (
    <div lang={dictId.htmlLang} className="flex min-h-screen flex-col">
      <FloatingNav dict={dictId} isSubpage />

      <main
        id="main-content"
        className="flex flex-1 items-center justify-center bg-[#000000] px-4 pb-20 pt-24 sm:px-6"
      >
        <section
          aria-labelledby="not-found-heading"
          className="w-full max-w-[680px] rounded-2xl border border-[#313131] bg-[#181818] p-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#313131] bg-[#272727]">
              <Compass
                size={24}
                weight="duotone"
                className="text-[#5EEAD4]"
                aria-hidden="true"
              />
            </div>
            <span className="font-numeric heading-5 text-[#5EEAD4]">
              {dictId.notFound.code}
            </span>
          </div>

          <h1 id="not-found-heading" className="heading-3 mt-6 text-[#FFFFFF]">
            {dictId.notFound.title}
          </h1>

          <p className="body-3 mt-4 text-[#C4C4C4]">
            {dictId.notFound.description}
          </p>
          <p className="caption-2 mt-2 text-[#9B9B9B]">
            {dictEn.notFound.title}. {dictEn.notFound.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/" className="btn-primary button-md">
              <ArrowLeft size={18} weight="bold" aria-hidden="true" />
              <span>{dictId.notFound.backHome}</span>
            </Link>
            <Link href="/en" className="btn-secondary button-md">
              <span>{dictEn.notFound.backHome}</span>
            </Link>
            <Link
              href="/feedback"
              className="caption-1 px-2 py-2 text-[#5EEAD4] transition-opacity duration-300 hover:opacity-80"
            >
              {dictId.notFound.openFeedback}
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter dict={dictId} />
    </div>
  );
}
