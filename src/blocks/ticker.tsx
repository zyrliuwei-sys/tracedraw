import { tDynamic } from '@/core/i18n/dynamic';
import { m } from '@/paraglide/messages.js';

const ITEMS = [1, 2, 3, 4, 5, 6, 7, 8];

export function Ticker() {
  return (
    <section className="border-border/70 bg-muted/40 border-y py-10">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-muted-foreground mb-6 text-center text-xs tracking-[0.2em] uppercase">
          {m['landing.ticker.title']()}
        </p>
        <div className="badge-marquee overflow-hidden">
          <div className="badge-marquee-track flex w-max items-center gap-4">
            {[...ITEMS, ...ITEMS].map((n, i) => (
              <span
                key={`${n}-${i}`}
                aria-hidden={i >= ITEMS.length}
                className="border-border bg-background text-foreground/80 flex items-center gap-2 rounded-full border px-5 py-2 text-sm whitespace-nowrap"
              >
                <span className="size-1.5 rounded-full bg-violet-500" />
                {tDynamic(`landing.ticker.${n}`)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
