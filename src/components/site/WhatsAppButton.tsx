import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { cx } from "@/lib/utils";

/** The main action everywhere on the site: a WhatsApp chat with the message written. */
export function WhatsAppButton({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={cx(
        "inline-flex min-h-14 items-center justify-center gap-3 bg-ink px-8 py-3 text-center text-base text-white transition-colors duration-500 hover:bg-gold-dark",
        className,
      )}
    >
      <WhatsAppIcon size={20} className="shrink-0" />
      <span>{children}</span>
    </a>
  );
}
