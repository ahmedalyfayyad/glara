"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { useI18n } from "@/components/providers/I18nProvider";
import { Accordion } from "@/components/ui/Accordion";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { ArrowRightIcon, PhoneIcon, SpinnerIcon } from "@/components/icons";
import { Price } from "@/components/product/Price";
import { PHONE_DISPLAY, TEL_HREF, whatsappHref } from "@/lib/contact";
import { cx, latinDigits } from "@/lib/utils";
import { fill } from "@/i18n";

/** The transparent front view needs room around it; the scenes fill the frame. */
const isCut = (url: string) => url.endsWith("-cut.webp");

export type DetailProduct = {
  id: string;
  slug: string;
  name: string;
  collection: string;
  tagline: string;
  description: string;
  basePrice: number;
  materials: string;
  installation: string;
  warranty: string;
  specs: Array<{ label: string; value: string }>;
  images: Array<{ url: string; alt: string }>;
  finishes: Array<{ key: string; label: string; swatch: string; imageUrl: string; priceDelta: number }>;
  sizes: Array<{ label: string; priceDelta: number }>;
};

export function ProductDetail({
  product,
  colours,
}: {
  product: DetailProduct;
  colours: Array<{ slug: string; label: string; swatch: string }>;
}) {
  const { locale, t } = useI18n();
  const { addItem, notify } = useCart();

  const [sizeLabel, setSizeLabel] = useState(product.sizes[0]?.label ?? "");
  const [activeImage, setActiveImage] = useState(0);
  const [adding, setAdding] = useState(false);
  const [width, setWidth] = useState("");

  const finish = product.finishes[0];
  const size = product.sizes.find((row) => row.label === sizeLabel);
  const gallery = product.images;
  const main = gallery[activeImage] ?? gallery[0];

  // Until a price and a size exist, the order starts on WhatsApp.
  const orderable = product.basePrice > 0 && product.sizes.length > 0;
  const price =
    product.basePrice > 0
      ? product.basePrice + (finish?.priceDelta ?? 0) + (size?.priceDelta ?? 0)
      : 0;
  const cm = Number.parseInt(width, 10);
  const askHref = whatsappHref(
    t.whatsapp.product,
    `${t.product.finish}: ${finish?.label ?? product.name}`,
    cm > 0 && `${t.lab.width}: ${fill(t.lab.cm, { n: cm })}`,
  );

  async function add() {
    if (!finish || !sizeLabel) return;
    setAdding(true);
    const ok = await addItem({ productId: product.id, finishKey: finish.key, sizeLabel });
    setAdding(false);
    notify(ok ? t.product.added : t.common.error, ok ? "ok" : "error");
  }

  const accordionItems = [
    {
      title: t.product.specifications,
      content: (
        <dl className="divide-y divide-line">
          {product.specs.map((spec) => (
            <div key={spec.label} className="flex justify-between gap-6 py-3">
              <dt className="text-ink-60">{spec.label}</dt>
              <dd className="text-end text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    { title: t.product.materials, content: <p>{product.materials}</p> },
    { title: t.product.installationGuide, content: <p>{product.installation}</p> },
    { title: t.product.warranty, content: <p>{product.warranty}</p> },
  ];

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      {/* Gallery — the render carries the page, so it runs edge to edge */}
      <div className="lg:sticky lg:top-28 lg:h-fit">
        <div className="relative aspect-square w-full overflow-hidden bg-bone">
          {main && (
            <Image
              key={main.url}
              src={main.url}
              alt={main.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={isCut(main.url) ? "object-contain p-8" : "object-cover"}
              style={{ animation: "glara-fade 0.5s var(--ease-luxe) both" }}
            />
          )}
        </div>

        {gallery.length > 1 && (
          <div className="mt-5 grid grid-cols-4 gap-3" role="group" aria-label={t.product.gallery}>
            {gallery.slice(0, 4).map((image, index) => (
              <button
                key={image.url}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={fill(t.product.viewImage, { n: index + 1 })}
                aria-current={index === activeImage}
                className={cx(
                  "relative aspect-square overflow-hidden border transition-[opacity,border-color] duration-500",
                  index === activeImage
                    ? "border-gold opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image.url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 12vw, 22vw"
                  className={isCut(image.url) ? "object-contain p-1" : "object-cover"}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Buy panel */}
      <div className="lg:pt-4">
        <p className="text-sm text-gold-dark">{product.collection}</p>
        <h1 className="mt-4 text-[clamp(28px,4vw,40px)] font-light leading-tight tracking-[-0.01em]">
          {product.name}
        </h1>
        <p className="mt-4 text-base text-ink-60">{product.tagline}</p>

        <p className="mt-7 text-2xl font-light md:text-[28px]">
          <Price amount={price} locale={locale} />
        </p>

        {/* Every finish is its own page, so the swatches are links */}
        <div className="mt-9" role="group" aria-label={t.product.finish}>
          <p className="text-sm text-ink-70">{t.product.finish}</p>
          <div className="mt-4 flex flex-wrap gap-5">
            {colours.map((row) => {
              const current = row.slug === product.slug;
              return (
                <Link
                  key={row.slug}
                  href={`/${locale}/units/${row.slug}`}
                  aria-current={current ? "page" : undefined}
                  className="flex flex-col items-center gap-2"
                >
                  <span
                    className={cx(
                      "h-11 w-11 rounded-full border transition-[box-shadow,border-color] duration-300",
                      current
                        ? "border-gold ring-2 ring-gold ring-offset-2"
                        : "border-ink/15 hover:border-ink-40",
                    )}
                    style={{ backgroundColor: row.swatch }}
                  />
                  <span className={cx("text-sm", current ? "text-ink" : "text-ink-60")}>{row.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {orderable ? (
          <>
            <fieldset className="mt-8">
              <legend className="label-caps text-gold">{t.product.size}</legend>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.sizes.map((row) => (
                  <button
                    key={row.label}
                    type="button"
                    onClick={() => setSizeLabel(row.label)}
                    aria-pressed={row.label === sizeLabel}
                    className={cx(
                      "min-w-[86px] border px-5 py-2.5 text-sm transition-colors duration-300",
                      row.label === sizeLabel
                        ? "border-gold bg-gold text-white"
                        : "border-gold/40 text-ink-60 hover:border-gold hover:text-ink",
                    )}
                  >
                    {row.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <button
              type="button"
              onClick={add}
              disabled={adding}
              className="mt-9 flex h-14 w-full items-center justify-center gap-2 bg-gold text-base font-light lowercase tracking-[0.06em] text-white transition-colors duration-500 hover:bg-gold-dark disabled:opacity-60"
            >
              {adding && <SpinnerIcon size={18} />}
              {adding ? t.product.adding : t.product.addToCart}
            </button>
          </>
        ) : (
          <>
            <label className="mt-8 block">
              <span className="text-sm text-ink-70">{t.product.width}</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={3}
                dir="ltr"
                value={width}
                onChange={(event) => setWidth(latinDigits(event.target.value))}
                className="mt-3 block h-13 w-full max-w-[220px] border border-ink/25 bg-white px-4 text-lg outline-none transition-colors focus:border-gold-dark rtl:text-right"
              />
              <span className="mt-2 block text-sm text-ink-60">{t.product.widthHint}</span>
            </label>
            <WhatsAppButton href={askHref} className="mt-8 w-full">
              {t.product.askWhatsapp}
            </WhatsAppButton>
          </>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 text-base text-ink-70">
          <Link
            href={`/${locale}/customize?product=${product.slug}`}
            className="link-underline inline-flex items-center gap-2 hover:text-gold-dark"
          >
            {t.product.customize}
            <ArrowRightIcon size={15} className="flip-rtl" />
          </Link>

          <a href={TEL_HREF} className="link-underline inline-flex items-center gap-2 hover:text-gold-dark">
            <PhoneIcon size={16} />
            {t.product.call}
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
        </div>

        <p className="mt-10 text-base leading-[1.9] text-ink-70">{product.description}</p>

        <div className="mt-10">
          <Accordion items={accordionItems} />
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-60">{t.product.imageNote}</p>
      </div>
    </div>
  );
}
