import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { ExploreCollection } from "@/components/home/ExploreCollection";
import { CustomizeBand } from "@/components/home/CustomizeBand";
import { TrustBadges } from "@/components/home/TrustBadges";
import { Details } from "@/components/home/Details";
import { MeasureGuide } from "@/components/home/MeasureGuide";
import { GuideCards } from "@/components/guides/GuideCards";
import { JsonLd } from "@/components/site/JsonLd";
import { guides } from "@/content/guides";
import { listProducts } from "@/lib/queries";
import { languageTag, organization, orgRef } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import { getDictionary, toLocale } from "@/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);

  const products = await listProducts();

  const base = siteUrl();

  /*
   * Two graph nodes rather than one: the Organization is the business, the
   * WebSite is this site.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organization(locale),
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: t.meta.siteName,
        description: t.meta.description,
        inLanguage: languageTag(locale),
        publisher: orgRef(),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero products={products} locale={locale} />

      <div className="shell py-4 md:py-8">
        <hr className="mx-auto w-[225px] border-0 border-t border-line" />
      </div>

      <ExploreCollection products={products} locale={locale} />
      <CustomizeBand locale={locale} />
      <TrustBadges locale={locale} />
      <Details locale={locale} />
      <MeasureGuide locale={locale} />

      <section className="shell pb-20 md:pb-28" aria-labelledby="guides">
        <h2
          id="guides"
          className="mb-10 text-center text-[clamp(28px,5vw,48px)] font-light leading-[1.3] md:mb-14"
        >
          {t.guides.homeTitle}
        </h2>
        <GuideCards locale={locale} guides={guides.slice(0, 3)} />
        <p className="mt-12 text-center">
          <Link
            href={`/${locale}/guides`}
            className="text-base underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold-dark"
          >
            {t.guides.all}
          </Link>
        </p>
      </section>
    </>
  );
}
