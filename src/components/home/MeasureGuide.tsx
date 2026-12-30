import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { getDictionary, type Locale } from "@/i18n";
import { whatsappHref } from "@/lib/contact";

/** What to measure before asking for a price, ending in the chat that takes the numbers. */
export function MeasureGuide({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section className="shell py-16 md:py-24 lg:py-28" aria-labelledby="measure">
      <Reveal className="text-center">
        <p className="eyebrow text-gold-dark">{t.home.measureEyebrow}</p>
        <h2
          id="measure"
          className="mx-auto mt-6 max-w-[960px] text-[clamp(28px,5vw,48px)] font-light leading-[1.3]"
        >
          {t.home.measureTitle}
        </h2>
      </Reveal>

      <ol className="mt-12 grid border-t border-line md:mt-16 md:grid-cols-3">
        {t.home.measureSteps.map((step, index) => (
          <Reveal
            key={step.title}
            as="li"
            delay={index * 100}
            className="border-b border-line py-7 md:border-b-0 md:px-8 md:py-9 md:not-first:border-s"
          >
            <h3 className="text-xl font-normal md:text-2xl">{step.title}</h3>
            <p className="mt-3 text-base leading-[1.9] text-ink-70">{step.body}</p>
          </Reveal>
        ))}
      </ol>

      <div className="mt-10 text-center md:mt-14">
        <WhatsAppButton href={whatsappHref(t.whatsapp.measure)}>{t.home.measureCta}</WhatsAppButton>
      </div>
    </section>
  );
}
