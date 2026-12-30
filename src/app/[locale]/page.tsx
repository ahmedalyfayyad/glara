import { Hero } from "@/components/home/Hero";
import { ExploreCollection } from "@/components/home/ExploreCollection";
import { CustomizeBand } from "@/components/home/CustomizeBand";
import { TrustBadges } from "@/components/home/TrustBadges";
import { Details } from "@/components/home/Details";
import { MeasureGuide } from "@/components/home/MeasureGuide";
import { PHONE_E164, SOCIAL } from "@/lib/contact";
import { listProducts } from "@/lib/queries";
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
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "GLARA",
        description: t.meta.description,
        url: base,
        logo: `${base}/brand/logo.png`,
        address: { "@type": "PostalAddress", addressCountry: "EG" },
        telephone: PHONE_E164,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: PHONE_E164,
          availableLanguage: ["ar", "en"],
        },
        sameAs: Object.values(SOCIAL),
        areaServed: "EG",
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: t.meta.siteName,
        description: t.meta.description,
        inLanguage: locale === "ar" ? "ar-EG" : "en",
        publisher: { "@id": `${base}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero products={products} locale={locale} />

      <div className="shell py-4 md:py-8">
        <hr className="mx-auto w-[225px] border-0 border-t border-line" />
      </div>

      <ExploreCollection products={products} locale={locale} />
      <CustomizeBand locale={locale} />
      <TrustBadges locale={locale} />
      <Details locale={locale} />
      <MeasureGuide locale={locale} />
    </>
  );
}
