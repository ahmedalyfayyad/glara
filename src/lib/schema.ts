import { getDictionary, type Locale } from "@/i18n";
import { PHONE_E164, SOCIAL } from "@/lib/contact";
import { siteUrl } from "@/lib/site";

/** schema.org nodes shared by several pages. Only facts the site itself states. */

const orgId = () => `${siteUrl()}/#organization`;
export const orgRef = () => ({ "@id": orgId() });
export const languageTag = (locale: Locale) => (locale === "ar" ? "ar-EG" : "en");

export function organization(locale: Locale) {
  const base = siteUrl();
  const t = getDictionary(locale);
  return {
    "@type": "Organization",
    "@id": orgId(),
    name: t.meta.siteName,
    alternateName: ["جلارة", "GLARA", "glara.eg"].filter((name) => name !== t.meta.siteName),
    description: t.meta.description,
    url: base,
    logo: `${base}/brand/logo.png`,
    address: { "@type": "PostalAddress", addressCountry: "EG" },
    telephone: PHONE_E164,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: PHONE_E164,
      availableLanguage: ["ar", "en"],
    },
    sameAs: Object.values(SOCIAL),
    areaServed: { "@type": "Country", name: "Egypt" },
  };
}

/** `trail` follows the home page; each path is what comes after the locale. */
export function breadcrumbs(locale: Locale, trail: Array<{ name: string; path: string }>) {
  const base = `${siteUrl()}/${locale}`;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: getDictionary(locale).meta.siteName, path: "" }, ...trail].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${base}${item.path}`,
      }),
    ),
  };
}
