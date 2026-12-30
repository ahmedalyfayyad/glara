import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/content/guides";
import type { Locale } from "@/i18n";

export function GuideCards({
  locale,
  guides,
  heading: Heading = "h3",
}: {
  locale: Locale;
  guides: Guide[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {guides.map((guide) => (
        <li key={guide.slug}>
          <Link href={`/${locale}/guides/${guide.slug}`} className="group block">
            <div className="relative aspect-4/3 overflow-hidden bg-bone">
              {/* The heading under it names the link, so the picture stays silent */}
              <Image
                src={guide.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="object-cover transition-transform duration-[900ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
              />
            </div>
            <Heading className="mt-5 text-xl font-normal leading-[1.5] transition-colors group-hover:text-gold-dark">
              {guide[locale].title}
            </Heading>
            <p className="mt-2 text-base leading-[1.8] text-ink-60">{guide[locale].description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
