import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/lib/faq";
import { useT } from "@/lib/i18n";

export function Faq() {
  const { t } = useT();
  return (
    <section className="container-luxe section-y border-t border-foreground/10">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="eyebrow">{t("FAQ")}</div>
          <h2 className="mt-4 text-3xl md:text-4xl text-balance">{t("Frequently asked questions")}</h2>
        </div>
        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-foreground/15">
            {FAQ.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`} className="border-foreground/15">
                <AccordionTrigger className="text-left font-display text-lg hover:no-underline">
                  {t(item.q)}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 leading-relaxed">{t(item.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
