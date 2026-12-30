"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappHref } from "@/lib/contact";

/** Within thumb reach on every page, except where the page has its own order button. */
export function FloatingWhatsApp() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // The header already carries WhatsApp at the top, and the hero arrows need the corner.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 480);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  if (!scrolled) return null;
  if (/\/(customize|units\/.+|contact|checkout|admin)/.test(pathname)) return null;

  return (
    <a
      href={whatsappHref(t.whatsapp.general)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={t.whatsapp.cta}
      className="fixed bottom-5 end-5 z-[90] flex h-14 items-center gap-2.5 rounded-full bg-ink px-5 text-white shadow-[0_10px_28px_rgba(26,26,26,0.25)] transition-colors duration-500 hover:bg-gold-dark md:bottom-8 md:end-8"
    >
      <WhatsAppIcon size={24} />
      <span className="text-base">{t.whatsapp.short}</span>
    </a>
  );
}
