"use client";

import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { useI18n } from "@/components/providers/I18nProvider";

export default function NotFound() {
  const { locale, t } = useI18n();

  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-[clamp(72px,16vw,180px)] leading-none text-line">404</p>
      <h1 className="mt-6 font-display text-3xl md:text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 max-w-[44ch] text-base text-ink-60">{t.notFound.body}</p>
      <Link href={`/${locale}`} className={buttonClass("solid", "md", "mt-9")}>
        {t.notFound.cta}
      </Link>
    </div>
  );
}
