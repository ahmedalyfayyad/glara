import type { Metadata } from "next";
import { PageTitle } from "@/components/site/PageTitle";
import { CustomizeLab, type LabProduct } from "@/components/lab/CustomizeLab";
import { listProducts } from "@/lib/queries";
import { getDictionary, type Locale, toLocale } from "@/i18n";
import { localeAlternates } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);
  return {
    title: t.meta.customizeTitle,
    description: t.lab.subtitle,
    alternates: localeAlternates(locale, "/customize"),
  };
}

export default async function CustomizePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ locale: localeParam }, search] = await Promise.all([params, searchParams]);
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);
  const range = await listProducts();

  const products: LabProduct[] = range.map((row) => ({
    id: row.id,
    slug: row.slug,
    image: row.image,
    basePrice: row.basePrice,
    finish: {
      key: row.swatches[0]?.key ?? "",
      label: (locale === "ar" ? row.swatches[0]?.labelAr : row.swatches[0]?.label) ?? row.name,
      swatch: row.swatches[0]?.swatch ?? "",
    },
  }));

  return (
    <>
      <PageTitle size="md" subtitle={t.lab.subtitle}>
        {t.nav.customize}
      </PageTitle>

      <div className="shell pb-24 pt-12 md:pt-16">
        <CustomizeLab products={products} initialSlug={search.product} />
      </div>
    </>
  );
}
