import type { Metadata } from "next";
import { PageTitle } from "@/components/site/PageTitle";
import { ProductCard } from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, toLocale } from "@/i18n";
import { listProducts } from "@/lib/queries";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata, siteUrl } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/units",
    title: t.meta.unitsTitle,
    description: t.meta.unitsDescription,
  });
}

export default async function UnitsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);
  const products = await listProducts();

  return (
    <>
      <JsonLd data={breadcrumbs(locale, [{ name: t.units.title, path: "/units" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: t.meta.unitsTitle,
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${siteUrl()}/${locale}/units/${product.slug}`,
          })),
        }}
      />
      <PageTitle size="md" subtitle={t.units.subtitle}>
        {t.units.title}
      </PageTitle>

      <div className="shell pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard
                product={product}
                locale={locale}
                priority={index < 2}
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 92vw"
              />
            </Reveal>
          ))}
        </div>

        <section className="mt-20 bg-bone px-6 py-14 text-center md:mt-28 md:py-20">
          <h2 className="text-[clamp(26px,4vw,40px)] font-light leading-[1.3]">
            {t.units.customTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-base leading-[1.9] text-ink-70">
            {t.units.customBody}
          </p>
          <ButtonLink href={`/${locale}/customize`} size="lg" className="mt-8 rtl:text-base rtl:tracking-normal">
            {t.nav.customize}
          </ButtonLink>
        </section>
      </div>
    </>
  );
}
