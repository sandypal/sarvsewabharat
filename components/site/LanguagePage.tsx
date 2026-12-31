import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { languageAlternates, languages, languagesReviewed, type Language } from "@/lib/languages";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function languageMetadata(code: Language): Metadata {
  const t = languages[code];
  return {
    ...pageMetadata({ title: t.title, description: t.description, path: t.path, shareTitle: t.title, locale: t.locale, languages: languageAlternates }),
    title: { absolute: t.title },
    ...(!languagesReviewed && { robots: { index: false, follow: true } }),
  };
}

const link = "inline-flex min-h-11 items-center font-semibold break-all text-primary underline underline-offset-4";

export default function LanguagePage({ code }: { code: Language }) {
  const t = languages[code];
  return (
    <div lang={code}>
      <section className="bg-secondary">
        <div className="mx-auto max-w-3xl px-5 py-14 text-center sm:px-6 lg:py-20">
          <h1 className="text-4xl font-bold leading-snug sm:text-5xl sm:leading-snug">{t.heading}</h1>
          <p className="mt-4 text-lg">{t.intro}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg"><Link href="/donate">{t.donate}</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/volunteer">{t.volunteer}</Link></Button>
          </div>
          <p className="mt-6 text-sm">{t.english}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-5 py-14 sm:px-6 lg:py-20">
        <section>
          <h2 className="text-3xl font-bold leading-snug">{t.workTitle}</h2>
          <ul className="mt-5 grid gap-x-12 sm:grid-cols-2">
            {t.work.map((w) => (
              <li key={w.slug} className="border-t border-border py-5">
                <h3 className="text-xl font-bold">{w.name}</h3>
                <p className="mt-1">{w.text}</p>
                <Link href={`/initiatives/${w.slug}`} className={link}>
                  {t.more}<span className="sr-only">: {w.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          <section>
            <h2 className="text-2xl font-bold">{t.giveTitle}</h2>
            <p className="mt-2">{t.give}</p>
            <Link href="/donate" className={link}>{t.donate}</Link>
          </section>
          <section>
            <h2 className="text-2xl font-bold">{t.csrTitle}</h2>
            <p className="mt-2">{t.csr}</p>
            <Link href="/csr" className={link}>{t.csrLink}</Link>
          </section>
          <section>
            <h2 className="text-2xl font-bold">{t.contactTitle}</h2>
            <a href={site.phoneHref} className={`mt-2 ${link}`}>{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
          </section>
        </div>
      </div>
    </div>
  );
}
