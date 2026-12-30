import type { Metadata } from "next";
import { GuideCards } from "@/components/guides/GuideCards";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTitle } from "@/components/site/PageTitle";
import { getDictionary, toLocale } from "@/i18n";
import { guides } from "@/content/guides";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/guides",
    title: t.guides.metaTitle,
    description: t.guides.description,
  });
}

export default async function GuidesPage({ params }: Props) {
  const locale = toLocale((await params).locale);
  const t = getDictionary(locale);

  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: t.guides.title, path: "/guides" }])} />
      <PageTitle size="md" subtitle={t.guides.subtitle}>
        {t.guides.title}
      </PageTitle>
      <div className="shell pb-24 pt-12 md:pt-16">
        <GuideCards locale={locale} guides={guides} heading="h2" />
      </div>
    </>
  );
}
