import { catalogue } from "../../../prisma/catalogue";
import { finishCopy } from "@/content/finishes";
import { guides } from "@/content/guides";
import { getDictionary, type Locale } from "@/i18n";
import { PHONE_DISPLAY, PHONE_E164, SOCIAL } from "@/lib/contact";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** The site in plain text for AI assistants (llmstxt.org), written from the same copy as the pages. */
export function GET() {
  const base = siteUrl();
  const ar = getDictionary("ar");
  const en = getDictionary("en");
  const link = (locale: Locale, path: string, title: string, note: string) =>
    `- [${title}](${base}/${locale}${path}): ${note}`;

  const text = [
    "# جلارة (GLARA)",
    "",
    `> ${ar.meta.description}`,
    "",
    en.meta.description,
    "",
    `- واتساب واتصال: ${PHONE_DISPLAY} (${PHONE_E164})`,
    `- ${ar.support.faqs.items[0].a}`,
    `- ${en.support.faqs.items[0].a}`,
    `- Instagram: ${SOCIAL.instagram}`,
    `- TikTok: ${SOCIAL.tiktok}`,
    "",
    "## الوحدات",
    "",
    ...catalogue.map((product) =>
      link("ar", `/units/${product.slug}`, product.nameAr, finishCopy[product.slug].ar.description),
    ),
    link("ar", "/customize", ar.nav.customize, ar.lab.subtitle),
    "",
    "## أدلة الشراء والقياس",
    "",
    ...guides.map((guide) => link("ar", `/guides/${guide.slug}`, guide.ar.title, guide.ar.answer)),
    "",
    "## الضمان والدعم",
    "",
    link("ar", "/support/warranty", ar.support.warranty.title, ar.support.warranty.intro),
    link("ar", "/support/installation", ar.support.installation.title, ar.support.installation.intro),
    link("ar", "/support/care", ar.support.care.title, ar.support.care.intro),
    "",
    "## أسئلة بتتكرر",
    "",
    ...ar.support.faqs.items.flatMap((item) => [`### ${item.q}`, "", item.a, ""]),
    "## English",
    "",
    link("en", "/units", en.meta.unitsTitle, en.meta.unitsDescription),
    ...guides.map((guide) => link("en", `/guides/${guide.slug}`, guide.en.title, guide.en.answer)),
    link("en", "/support/warranty", en.support.warranty.title, en.support.warranty.intro),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
