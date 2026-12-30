import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { ProductDetail, type DetailProduct } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { getProductBySlug, listProducts, localised } from "@/lib/queries";
import { prisma } from "@/lib/prisma";
import { getDictionary, type Locale, toLocale } from "@/i18n";
import { CURRENCY } from "@/lib/money";
import { JsonLd } from "@/components/site/JsonLd";
import { finishCopy, imageAlt } from "@/content/finishes";
import { getGuide } from "@/content/guides";
import { breadcrumbs, organization, orgRef } from "@/lib/schema";
import { pageMetadata, siteUrl } from "@/lib/site";
import { parseSpecs } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const product = await getProductBySlug(slug);
  if (!product) return { title: getDictionary(locale).errors.notFound };

  const name = localised(product, "name", locale as Locale);
  const tagline = localised(product, "tagline", locale as Locale);

  const copy = finishCopy[slug]?.[locale];
  return pageMetadata({
    locale,
    path: `/units/${slug}`,
    title: copy?.title ?? name,
    description: copy?.description ?? tagline,
    image: product.images[0]?.url,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);

  const product = await getProductBySlug(slug);
  if (!product) {
    // A unit we no longer make: old links and search results land on the range.
    const retired = await prisma.product.findUnique({ where: { slug }, select: { id: true } });
    if (retired) permanentRedirect(`/${locale}/units`);
    notFound();
  }

  const range = await listProducts();
  const related = range.filter((item) => item.id !== product.id);
  const colours = range.map((item) => ({
    slug: item.slug,
    label: locale === "ar" ? item.swatches[0]?.labelAr : item.swatches[0]?.label,
    swatch: item.swatches[0]?.swatch,
  }));

  const detail: DetailProduct = {
    id: product.id,
    slug: product.slug,
    name: localised(product, "name", locale),
    collection: localised(product, "collection", locale),
    tagline: localised(product, "tagline", locale),
    description: localised(product, "description", locale),
    basePrice: product.basePrice,
    materials: localised(product, "materials", locale),
    installation: localised(product, "installation", locale),
    warranty: localised(product, "warranty", locale),
    specs: parseSpecs(product.specs).map((spec) => ({
      label: locale === "ar" ? spec.labelAr : spec.label,
      value: locale === "ar" ? spec.valueAr : spec.value,
    })),
    images: product.images.map((image) => ({
      url: image.url,
      alt: imageAlt(image.url, image.alt, locale),
    })),
    finishes: product.finishes.map((finish) => ({
      key: finish.key,
      label: locale === "ar" ? finish.labelAr : finish.label,
      swatch: finish.swatch,
      imageUrl: finish.imageUrl,
      priceDelta: finish.priceDelta,
    })),
    sizes: product.sizes.map((size) => ({ label: size.label, priceDelta: size.priceDelta })),
  };

  const base = siteUrl();
  const url = `${base}/${locale}/units/${slug}`;
  const copy = finishCopy[slug]?.[locale];
  const colourGuide = getGuide("vanity-colour");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        url,
        sku: slug,
        name: copy?.title ?? detail.name,
        description: copy?.description ?? detail.tagline,
        image: detail.images.map((image) => `${base}${image.url}`),
        brand: { "@type": "Brand", name: "GLARA" },
        manufacturer: orgRef(),
        category: detail.collection,
        color: detail.finishes[0]?.label,
        material: t.home.materialTitle,
        additionalProperty: [
          ...detail.specs.map((spec) => ({
            "@type": "PropertyValue",
            name: spec.label,
            value: spec.value,
          })),
          { "@type": "PropertyValue", name: t.product.warranty, value: detail.warranty },
        ],
        // No price yet means no offer: search engines must never be told "0".
        ...(product.basePrice > 0 && {
          offers: {
            "@type": "Offer",
            url,
            price: product.basePrice,
            priceCurrency: CURRENCY,
            availability: "https://schema.org/PreOrder",
          },
        }),
      },
      organization(locale),
    ],
  };

  return (
    <>
      <JsonLd
        data={breadcrumbs(locale, [
          { name: t.units.title, path: "/units" },
          { name: detail.name, path: `/units/${slug}` },
        ])}
      />
      <JsonLd data={jsonLd} />

      <div className="shell pb-20 pt-8 md:pb-28 md:pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-40 md:mb-12">
          <Link href={`/${locale}/units`} className="link-underline hover:text-ink">
            {t.units.title}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-60">{detail.name}</span>
        </nav>

        <ProductDetail product={detail} colours={colours} />

        {copy && (
          <section className="mx-auto mt-20 max-w-[760px] text-center md:mt-28">
            <h2 className="text-2xl font-light md:text-3xl">{t.guides.pairsTitle}</h2>
            {copy.pairs.map((line) => (
              <p key={line} className="mt-4 text-base leading-[1.9] text-ink-70">
                {line}
              </p>
            ))}
            {colourGuide && (
              <Link
                href={`/${locale}/guides/${colourGuide.slug}`}
                className="mt-6 inline-block text-base underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold-dark"
              >
                {colourGuide[locale].title}
              </Link>
            )}
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-24 md:mt-32">
            <h2 className="text-center text-2xl font-light tracking-[0.02em] md:text-3xl">
              {t.product.relatedTitle}
            </h2>
            <div className="rail -mx-5 mt-10 gap-5 px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-3">
              {related.map((item, index) => (
                <Reveal
                  key={item.id}
                  delay={index * 80}
                  className="w-[72vw] max-w-[360px] sm:w-auto sm:max-w-none"
                >
                  <ProductCard product={item} locale={locale} sizes="(min-width: 640px) 30vw, 72vw" />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
