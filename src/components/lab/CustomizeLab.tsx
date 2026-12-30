"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Price } from "@/components/product/Price";
import { TextArea } from "@/components/ui/Field";
import { PhoneIcon } from "@/components/icons";
import { fill } from "@/i18n";
import { PHONE_DISPLAY, TEL_HREF, whatsappHref } from "@/lib/contact";
import { cx, latinDigits } from "@/lib/utils";

// three.js has no business in the server bundle, and the canvas has nothing to
// render until it is in front of someone.
const VanityScene = dynamic(
  () => import("@/components/lab/VanityScene").then((m) => m.VanityScene),
  { ssr: false },
);

export type LabProduct = {
  id: string;
  slug: string;
  image: string;
  basePrice: number;
  finish: { key: string; label: string; swatch: string };
};

type Basin = "single" | "double";
type Dimension = "width" | "depth" | "height";

/** Wide enough for any real wall, tight enough to catch millimetres typed as centimetres. */
const LIMITS: Record<Dimension, { min: number; max: number }> = {
  width: { min: 30, max: 400 },
  depth: { min: 20, max: 80 },
  height: { min: 20, max: 100 },
};

/** What the model shows until a size is typed. These never reach the order. */
const PREVIEW: Record<Dimension, number> = { width: 80, depth: 46, height: 50 };
const DIMENSIONS: Dimension[] = ["width", "depth", "height"];

export function CustomizeLab({
  products,
  initialSlug,
}: {
  products: LabProduct[];
  initialSlug?: string;
}) {
  const { locale, t } = useI18n();

  const [slug, setSlug] = useState(initialSlug);
  const [size, setSize] = useState<Record<Dimension, string>>({ width: "", depth: "", height: "" });
  const [basin, setBasin] = useState<Basin>("single");
  const [notes, setNotes] = useState("");
  const [view, setView] = useState<"3d" | "photo">("3d");
  const [open, setOpen] = useState(false);

  const product = products.find((row) => row.slug === slug) ?? products[0];
  if (!product) return null;

  const valueOf = (key: Dimension) => {
    const cm = Number.parseInt(size[key], 10);
    return cm >= LIMITS[key].min && cm <= LIMITS[key].max ? cm : null;
  };
  const isWrong = (key: Dimension) => size[key] !== "" && valueOf(key) === null;

  const summary = [
    { label: t.lab.color, value: product.finish.label },
    ...DIMENSIONS.map((key) => {
      const cm = valueOf(key);
      return { label: t.lab[key], value: cm ? fill(t.lab.cm, { n: cm }) : t.lab.unspecified };
    }),
    { label: t.lab.basin, value: t.lab.basinOptions[basin] },
  ];

  const href = whatsappHref(
    t.whatsapp.custom,
    ...summary.map((row) => `${row.label}: ${row.value}`),
    notes.trim() && `${t.lab.notes}: ${notes.trim()}`,
  );

  const pill = "px-4 py-2 text-sm transition-colors duration-300";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* The unit itself, first on a phone and pinned beside the form on a desktop */}
      <div className="lg:sticky lg:top-28 lg:h-fit">
        <div className="relative aspect-square overflow-hidden bg-bone sm:aspect-4/3">
          {view === "3d" ? (
            <VanityScene
              config={{
                finish: product.finish.key,
                width: valueOf("width") ?? PREVIEW.width,
                depth: valueOf("depth") ?? PREVIEW.depth,
                height: valueOf("height") ?? PREVIEW.height,
                basin,
                open,
              }}
            />
          ) : (
            <Image
              key={product.image}
              src={product.image}
              alt={product.finish.label}
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
          )}

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
            <div className="pointer-events-auto flex overflow-hidden rounded-full border border-line bg-white">
              {(["3d", "photo"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setView(mode)}
                  aria-pressed={view === mode}
                  className={cx(pill, view === mode ? "bg-ink text-white" : "text-ink-70 hover:text-ink")}
                >
                  {mode === "3d" ? t.lab.view3d : t.lab.viewPhoto}
                </button>
              ))}
            </div>
            {view === "3d" && (
              <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-pressed={open}
                className={cx(
                  pill,
                  "pointer-events-auto rounded-full border border-line bg-white text-ink-70 hover:text-ink",
                )}
              >
                {open ? t.lab.closeDrawer : t.lab.openDrawer}
              </button>
            )}
          </div>

          {view === "3d" && (
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-ink-60">
              {t.lab.dragToRotate}
            </p>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-60">{t.lab.previewNote}</p>
      </div>

      <div className="space-y-10">
        <fieldset>
          <legend className="text-xl font-normal">{t.lab.color}</legend>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {products.map((row) => {
              const active = row.slug === product.slug;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSlug(row.slug)}
                  aria-pressed={active}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <span
                    className={cx(
                      "h-14 w-14 rounded-full border transition-[box-shadow,border-color] duration-300 sm:h-16 sm:w-16",
                      active
                        ? "border-gold ring-2 ring-gold ring-offset-2"
                        : "border-ink/15 group-hover:border-ink-40",
                    )}
                    style={{ backgroundColor: row.finish.swatch }}
                  />
                  <span className={cx("text-sm", active ? "text-ink" : "text-ink-60")}>
                    {row.finish.label}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-normal">{t.lab.sizes}</legend>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {DIMENSIONS.map((key) => (
              <label key={key} className="block">
                <span className="text-sm text-ink-70">{t.lab[key]}</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={3}
                  dir="ltr"
                  value={size[key]}
                  onChange={(event) =>
                    setSize((current) => ({ ...current, [key]: latinDigits(event.target.value) }))
                  }
                  aria-invalid={isWrong(key)}
                  aria-describedby={isWrong(key) ? `lab-${key}-error` : undefined}
                  className={cx(
                    "mt-2 block h-13 w-full border bg-white px-4 text-lg outline-none transition-colors focus:border-gold-dark rtl:text-right",
                    isWrong(key) ? "border-[#8a2f2f]" : "border-ink/25",
                  )}
                />
              </label>
            ))}
          </div>
          {DIMENSIONS.filter(isWrong).map((key) => (
            <p key={key} id={`lab-${key}-error`} role="alert" className="mt-3 text-sm text-[#8a2f2f]">
              {t.lab[key]}: {fill(t.lab.invalidSize, LIMITS[key])}
            </p>
          ))}
          <p className="mt-3 text-sm leading-relaxed text-ink-60">{t.lab.sizeHint}</p>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-normal">{t.lab.basin}</legend>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {(["single", "double"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setBasin(key)}
                aria-pressed={basin === key}
                className={cx(
                  "min-h-12 border px-4 text-base transition-colors duration-300",
                  basin === key
                    ? "border-ink bg-ink text-white"
                    : "border-ink/25 text-ink-70 hover:border-ink hover:text-ink",
                )}
              >
                {t.lab.basinOptions[key]}
              </button>
            ))}
          </div>
        </fieldset>

        <TextArea
          label={t.lab.notes}
          placeholder={t.lab.notesPlaceholder}
          value={notes}
          maxLength={500}
          onChange={(event) => setNotes(event.target.value)}
        />

        <section className="border-t border-line pt-8" aria-labelledby="lab-summary">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="lab-summary" className="text-xl font-normal">
              {t.lab.summary}
            </h2>
            <p className="text-base text-ink-70">
              <Price amount={product.basePrice} locale={locale} />
            </p>
          </div>
          <dl className="mt-4 divide-y divide-line">
            {summary.map((row) => (
              <div key={row.label} className="flex justify-between gap-4 py-2.5 text-base">
                <dt className="text-ink-60">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>

          <WhatsAppButton href={href} className="mt-6 w-full">
            {t.lab.send}
          </WhatsAppButton>
          <a
            href={TEL_HREF}
            className="mt-4 flex items-center justify-center gap-2 py-2 text-base text-ink-70 hover:text-gold-dark"
          >
            <PhoneIcon size={16} />
            {t.product.call}
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
        </section>
      </div>
    </div>
  );
}
