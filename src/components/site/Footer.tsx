import Link from "next/link";
import { InstagramIcon, PhoneIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";
import { fill, getDictionary, type Locale } from "@/i18n";
import { PHONE_DISPLAY, SOCIAL, TEL_HREF, whatsappHref } from "@/lib/contact";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  const columns = [
    {
      title: t.footer.collections,
      links: [
        { label: t.footer.all, path: "/units" },
        { label: t.footer.custom, path: "/customize" },
        { label: t.nav.guides, path: "/guides" },
      ],
    },
    {
      title: t.footer.support,
      links: [
        { label: t.footer.supportLinks.installation, path: "/support/installation" },
        { label: t.footer.supportLinks.warranty, path: "/support/warranty" },
        { label: t.footer.supportLinks.care, path: "/support/care" },
        { label: t.footer.supportLinks.faqs, path: "/support/faqs" },
      ],
    },
  ];

  const icon =
    "grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-gold hover:text-gold-dark";

  return (
    <footer className="border-t border-line bg-white">
      {/* Extra room at the bottom so the floating button never covers the last line */}
      <div className="shell pb-28 pt-16 md:pb-24 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 max-w-[320px] lg:col-span-1">
            <p className="font-wordmark text-[26px] leading-none tracking-[0.1em]" lang="en">
              GLARA
            </p>
            <p className="mt-5 text-base leading-[1.8] text-ink-70">{t.footer.blurb}</p>
            <div className="mt-6 flex gap-3">
              <a href={SOCIAL.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram" className={icon}>
                <InstagramIcon size={18} />
              </a>
              <a href={SOCIAL.tiktok} target="_blank" rel="noreferrer noopener" aria-label="TikTok" className={icon}>
                <TikTokIcon size={18} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-base font-normal">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={`/${locale}${link.path}`}
                      className="link-underline text-base text-ink-70 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-base font-normal">
              <Link href={`/${locale}/contact`} className="link-underline">
                {t.footer.contact}
              </Link>
            </h2>
            <ul className="mt-5 space-y-3 text-base text-ink-70">
              <li>
                <a
                  href={whatsappHref(t.whatsapp.general)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-3 hover:text-ink"
                >
                  <WhatsAppIcon size={18} className="text-gold-dark" />
                  {t.whatsapp.short}
                </a>
              </li>
              <li>
                <a href={TEL_HREF} className="inline-flex items-center gap-3 hover:text-ink">
                  <PhoneIcon size={18} className="text-gold-dark" />
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-7 text-sm text-ink-60 md:flex-row md:justify-between">
          <p>{fill(t.footer.rights, { year: new Date().getFullYear() })}</p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
