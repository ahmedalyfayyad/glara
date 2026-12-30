/** The one number GLARA answers on, for calls and WhatsApp alike. */
export const PHONE_DISPLAY = "01021663521";
export const PHONE_E164 = "+201021663521";
export const TEL_HREF = `tel:${PHONE_E164}`;

export const SOCIAL = {
  instagram: "https://www.instagram.com/glara.eg",
  tiktok: "https://www.tiktok.com/@glara.eg",
} as const;

/** Opens WhatsApp with the message already written, so nobody starts from a blank chat. */
export function whatsappHref(...lines: Array<string | false | null | undefined>): string {
  const text = lines.filter(Boolean).join("\n");
  return `https://wa.me/${PHONE_E164.slice(1)}?text=${encodeURIComponent(text)}`;
}
