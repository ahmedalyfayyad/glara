import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { siteUrl } from "@/lib/site";
import { defaultLocale, locales } from "@/i18n/config";
import { guides } from "@/content/guides";

const STATIC_PATHS = [
  "",
  "/units",
  "/customize",
  "/guides",
  "/contact",
  "/support/installation",
  "/support/warranty",
  "/support/care",
  "/support/faqs",
];

/** Built once an hour, not only on deploy, so a catalogue change reaches search engines. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();

  /*
   * The first copy is generated at build time. A database that is unreachable then
   * should cost us the product URLs, not the whole deployment — `migrate deploy`
   * in the build script is what fails loudly when the connection is genuinely bad.
   */
  let products: Array<{ slug: string; updatedAt: Date; images: Array<{ url: string }> }> = [];
  try {
    products = await prisma.product.findMany({
      where: { active: true },
      select: {
        slug: true,
        updatedAt: true,
        images: { orderBy: { sortOrder: "asc" }, select: { url: true } },
      },
      orderBy: { sortOrder: "asc" },
    });
  } catch (error) {
    console.warn("sitemap: catalogue unavailable, emitting static routes only", error);
  }

  // Every page exists in both languages; each entry names its twin and the Arabic default.
  const entries = (path: string, rest: Partial<MetadataRoute.Sitemap[number]> = {}) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((code) => [code, `${base}/${code}${path}`])),
          "x-default": `${base}/${defaultLocale}${path}`,
        },
      },
      ...rest,
    }));

  // `lastModified` only where a real date exists: one that is always "now" gets ignored.
  return [
    ...STATIC_PATHS.flatMap((path) => entries(path)),
    ...products.flatMap((product) =>
      entries(`/units/${product.slug}`, {
        lastModified: product.updatedAt,
        images: product.images.map((image) => `${base}${image.url}`),
      }),
    ),
    ...guides.flatMap((guide) =>
      entries(`/guides/${guide.slug}`, {
        lastModified: guide.modified,
        images: [`${base}${guide.image}`],
      }),
    ),
  ];
}
