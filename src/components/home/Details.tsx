import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary, type Locale } from "@/i18n";

/** The open drawer in the middle, the design on one side and what it is made of on the other. */
export function Details({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section className="bg-bone py-16 md:py-24" aria-labelledby="details">
      <div className="shell">
        <Reveal>
          <h2
            id="details"
            className="text-center text-[clamp(28px,5vw,48px)] font-light leading-[1.3]"
          >
            {t.home.detailsTitle}
          </h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 md:mt-14 lg:grid-cols-[1fr_1.3fr_1fr] lg:gap-12">
          <Reveal className="order-2 lg:order-1">
            <Column title={t.home.designTitle} items={t.home.designList} />
          </Reveal>

          <Reveal className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-4/5 w-full max-w-[520px] overflow-hidden">
              <Image
                src="/products/glara-walnut-drawer.webp"
                alt={t.home.imageAlt}
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="order-3">
            <Column title={t.home.materialTitle} items={t.home.materialList} />
            <Link
              href={`/${locale}/support/warranty`}
              className="mt-6 inline-block text-base underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold-dark"
            >
              {t.home.materialCta}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Column({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <>
      <h3 className="text-xl font-normal md:text-2xl">{title}</h3>
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item} className="py-4 text-base leading-relaxed text-ink-70">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
