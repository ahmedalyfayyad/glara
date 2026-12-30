import { prisma } from "./prisma";
import type { Locale } from "@/i18n/config";

export type ProductListItem = {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  collection: string;
  collectionAr: string;
  type: string;
  tagline: string;
  taglineAr: string;
  basePrice: number;
  isNew: boolean;
  featured: boolean;
  image: string;
  imageAlt: string;
  hoverImage: string | null;
  /** The shot squared on to the unit, where one was taken. */
  elevationImage: string | null;
  finishKeys: string[];
  swatches: Array<{ key: string; swatch: string; label: string; labelAr: string }>;
};

const listSelect = {
  id: true,
  slug: true,
  name: true,
  nameAr: true,
  collection: true,
  collectionAr: true,
  type: true,
  tagline: true,
  taglineAr: true,
  basePrice: true,
  isNew: true,
  featured: true,
  images: {
    orderBy: { sortOrder: "asc" },
    select: { url: true, alt: true, elevation: true },
  },
  finishes: {
    orderBy: { sortOrder: "asc" },
    select: { key: true, swatch: true, label: true, labelAr: true },
  },
} as const;

type ListRow = {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  collection: string;
  collectionAr: string;
  type: string;
  tagline: string;
  taglineAr: string;
  basePrice: number;
  isNew: boolean;
  featured: boolean;
  images: Array<{ url: string; alt: string; elevation: boolean }>;
  finishes: Array<{ key: string; swatch: string; label: string; labelAr: string }>;
};

function toListItem(row: ListRow): ProductListItem {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    nameAr: row.nameAr,
    collection: row.collection,
    collectionAr: row.collectionAr,
    type: row.type,
    tagline: row.tagline,
    taglineAr: row.taglineAr,
    basePrice: row.basePrice,
    isNew: row.isNew,
    featured: row.featured,
    image: row.images[0]?.url ?? "/products/glara-oak-room.webp",
    imageAlt: row.images[0]?.alt ?? row.name,
    hoverImage: row.images.filter((image) => !image.elevation)[1]?.url ?? null,
    elevationImage: row.images.find((image) => image.elevation)?.url ?? null,
    finishKeys: row.finishes.map((finish) => finish.key),
    swatches: row.finishes,
  };
}

export async function listProducts(): Promise<ProductListItem[]> {
  const rows = await prisma.product.findMany({
    where: { active: true },
    select: listSelect,
    orderBy: { sortOrder: "asc" },
  });
  return rows.map(toListItem);
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findFirst({
    where: { slug, active: true },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      finishes: { orderBy: { sortOrder: "asc" } },
      sizes: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export function localised<T extends Record<string, unknown>>(
  row: T,
  key: string,
  locale: Locale,
): string {
  const field = locale === "ar" ? `${key}Ar` : key;
  const value = row[field] ?? row[key];
  return typeof value === "string" ? value : "";
}
