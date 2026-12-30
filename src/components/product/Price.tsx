import { getDictionary, type Locale } from "@/i18n";
import { formatPrice } from "@/lib/money";

/** A unit without a set price says so. It never shows a zero. */
export function Price({ amount, locale }: { amount: number; locale: Locale }) {
  const t = getDictionary(locale);
  if (amount <= 0) return <>{t.common.priceOnRequest}</>;
  return (
    <>
      <span className="me-1 text-ink-40">{t.common.from}</span>
      <span className="text-ink">{formatPrice(amount, locale)}</span>
    </>
  );
}
