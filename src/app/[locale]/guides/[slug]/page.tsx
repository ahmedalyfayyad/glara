import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideCards } from "@/components/guides/GuideCards";
import { JsonLd } from "@/components/site/JsonLd";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { imageAlt } from "@/content/finishes";
import { getGuide, guides } from "@/content/guides";
import { getDictionary, locales, toLocale } from "@/i18n";
import { whatsappHref } from "@/lib/contact";
import { breadcrumbs, languageTag, organization, orgRef } from "@/lib/schema";
import { pageMetadata, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => guides.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const guide = getGuide(slug);
  if (!guide) return { robots: { index: false } };
  return pageMetadata({
    locale,
    path: `/guides/${slug}`,
    title: guide[locale].title,
    description: guide[locale].description,
    image: guide.image,
    article: { published: guide.published, modified: guide.modified },
  });
}

export default async function GuidePage({ params }: Props) {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const guide = getGuide(slug);
  if (!guide) notFound();

  const t = getDictionary(locale);
  const copy = guide[locale];
  const base = siteUrl();
  const url = `${base}/${locale}/guides/${slug}`;

  const article = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: copy.title,
        description: copy.description,
        abstract: copy.answer,
        image: `${base}${guide.image}`,
        datePublished: guide.published,
        dateModified: guide.modified,
        inLanguage: languageTag(locale),
        mainEntityOfPage: url,
        author: orgRef(),
        publisher: orgRef(),
      },
      organization(locale),
    ],
  };

  return (
    <>
      <JsonLd
        data={breadcrumbs(locale, [
          { name: t.guides.title, path: "/guides" },
          { name: copy.title, path: `/guides/${slug}` },
        ])}
      />
      <JsonLd data={article} />

      <article className="shell pb-16 pt-8 md:pt-12">
        <div className="mx-auto max-w-[760px]">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-60">
            <Link href={`/${locale}/guides`} className="link-underline hover:text-ink">
              {t.guides.title}
            </Link>
          </nav>
          <h1 className="text-[clamp(30px,5vw,48px)] font-light leading-[1.35]">{copy.title}</h1>
          <p className="mt-6 border-s-2 border-gold ps-5 text-lg leading-[1.9]">{copy.answer}</p>

          <div className="relative mt-10 aspect-4/3 w-full overflow-hidden bg-bone">
            <Image
              src={guide.image}
              alt={imageAlt(guide.image, copy.title, locale)}
              fill
              priority
              sizes="(min-width: 800px) 760px, 92vw"
              className="object-cover"
            />
          </div>

          <div className="mt-12 space-y-11">
            {copy.sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-normal leading-[1.5] md:text-2xl">{section.title}</h2>
                {section.list && (
                  <ul className="mt-4 list-disc space-y-2 ps-5 text-base leading-[1.9] text-ink-70 marker:text-gold">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.body?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base leading-[1.9] text-ink-70">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <p className="mt-10 text-sm leading-relaxed text-ink-60">{t.guides.imageNote}</p>

          <div className="mt-10 border border-line p-8 text-center md:p-10">
            <h2 className="text-2xl font-light">{t.guides.askTitle}</h2>
            <p className="mx-auto mt-3 max-w-[44ch] text-base leading-[1.9] text-ink-70">{t.guides.askBody}</p>
            <WhatsAppButton href={whatsappHref(t.whatsapp.measure)} className="mt-7">
              {t.whatsapp.cta}
            </WhatsAppButton>
          </div>
        </div>
      </article>

      <section className="shell pb-24" aria-labelledby="more">
        <h2 id="more" className="mb-10 text-center text-2xl font-light md:text-3xl">
          {t.guides.more}
        </h2>
        <GuideCards locale={locale} guides={guides.filter((item) => item.slug !== slug).slice(0, 3)} />
      </section>
    </>
  );
}
