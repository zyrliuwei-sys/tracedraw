import { tDynamic } from '@/core/i18n/dynamic';
import { m } from '@/paraglide/messages.js';
import { ToolLinks } from '@/components/tool-links';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQ_KEYS = [
  'free',
  'cdr',
  'install',
  'privacy',
  'formats',
  'vs_tracedraw',
] as const;

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14">
          <h2 className="text-foreground text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
            {m['landing.faq.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg">
            {m['landing.faq.description']()}
          </p>
        </div>
        <Accordion className="border-border w-full border-t">
          {FAQ_KEYS.map((key) => (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger className="cursor-pointer py-6 text-left text-base font-semibold hover:no-underline">
                {tDynamic(`landing.faq.${key}.question`)}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                <ToolLinks text={tDynamic(`landing.faq.${key}.answer`)} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
