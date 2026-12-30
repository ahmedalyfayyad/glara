import Image from "next/image";
import Link from "next/link";
import type { ProductListItem } from "@/lib/queries";
import type { Locale } from "@/i18n";
import { imageAlt } from "@/content/finishes";
import { cx } from "@/lib/utils";
import { Price } from "@/components/product/Price";

/** One finish: the unit in its room, a second scene on hover, name and price under it. */
export function ProductCard({
  product,
  locale,
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  product: ProductListItem;
  locale: Locale;
  priority?: boolean;
  sizes?: string;
}) {
  const name = locale === "ar" ? product.nameAr : product.name;

  const media = (
    <div className={"relative aspect-4/5 w-full overflow-hidden bg-bone"}>
      <Image
        src={product.image}
        alt={imageAlt(product.image, product.imageAlt, locale)}
        fill
        sizes={sizes}
        priority={priority}
        className={cx(
          "object-cover transition-[opacity,transform] duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]",
          product.hoverImage && "group-hover:opacity-0",
        )}
      />
      {product.hoverImage && (
        <Image
          src={product.hoverImage}
          alt=""
          fill
          sizes={sizes}
          aria-hidden="true"
          className="object-cover opacity-0 transition-opacity duration-[900ms] ease-[var(--ease-luxe)] group-hover:opacity-100"
        />
      )}
    </div>
  );

  return (
    <Link
      href={`/${locale}/units/${product.slug}`}
      className="group block focus-visible:outline-none"
    >
      {media}

      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="text-base font-light leading-snug tracking-[0.02em] transition-colors group-hover:text-gold">
          {name}
        </h3>
        <p className="shrink-0 whitespace-nowrap text-sm text-ink-60">
          <Price amount={product.basePrice} locale={locale} />
        </p>
      </div>

      <p className="mt-1 text-sm leading-relaxed text-ink-60">
        {locale === "ar" ? product.taglineAr : product.tagline}
      </p>
    </Link>
  );
}
