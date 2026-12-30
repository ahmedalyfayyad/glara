import type { Metadata } from "next";
import { PageTitle } from "@/components/site/PageTitle";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { InstagramIcon, PhoneIcon, TikTokIcon } from "@/components/icons";
import { getDictionary, toLocale } from "@/i18n";
import { PHONE_DISPLAY, SOCIAL, TEL_HREF, whatsappHref } from "@/lib/contact";
import { localeAlternates } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);
  return {
    title: t.contact.title,
    description: t.contact.subtitle,
    alternates: localeAlternates(locale, "/contact"),
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const t = getDictionary(locale);

  return (
    <>
      <PageTitle size="md" subtitle={t.contact.subtitle}>
        {t.contact.title}
      </PageTitle>

      <div className="shell pb-24 pt-12 md:pt-16">
        <div className="mx-auto grid max-w-[920px] border-y border-line md:grid-cols-2">
          <section className="py-10 md:pe-12">
            <h2 className="text-2xl font-normal">{t.contact.whatsappTitle}</h2>
            <p className="mt-3 text-base leading-[1.9] text-ink-70">{t.contact.whatsappBody}</p>
            <WhatsAppButton href={whatsappHref(t.whatsapp.general)} className="mt-7 w-full">
              {t.whatsapp.cta}
            </WhatsAppButton>
          </section>

          <section className="border-t border-line py-10 md:border-s md:border-t-0 md:ps-12">
            <h2 className="text-2xl font-normal">{t.contact.callTitle}</h2>
            <p className="mt-3 text-base leading-[1.9] text-ink-70">{t.contact.callBody}</p>
            <a
              href={TEL_HREF}
              className="mt-7 flex min-h-14 items-center justify-center gap-3 border border-ink px-8 text-lg transition-colors duration-500 hover:border-gold-dark hover:text-gold-dark"
            >
              <PhoneIcon size={20} />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </section>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6 text-base text-ink-70">
          <p>{t.contact.followTitle}</p>
          <a href={SOCIAL.instagram} target="_blank" rel="noreferrer noopener" aria-label="Instagram" className="hover:text-gold-dark">
            <InstagramIcon size={24} />
          </a>
          <a href={SOCIAL.tiktok} target="_blank" rel="noreferrer noopener" aria-label="TikTok" className="hover:text-gold-dark">
            <TikTokIcon size={24} />
          </a>
        </div>
      </div>
    </>
  );
}
