import { ArrowRight, Check } from 'lucide-react';

import { tDynamic } from '@/core/i18n/dynamic';
import { Link } from '@/core/i18n/navigation';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { buttonVariants } from '@/components/ui/button';

const PLANS = [
  { key: 'free', featured: false },
  { key: 'pro', featured: true },
  { key: 'credits', featured: false },
] as const;

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-border/70 border-t px-4 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="text-foreground text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
            {m['landing.pricing.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            {m['landing.pricing.description']()}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map(({ key, featured }) => (
            <div
              key={key}
              className={cn(
                'border-border relative flex flex-col rounded-xl border p-8',
                featured ? 'bg-card ring-primary/40 ring-1' : 'bg-background'
              )}
            >
              {featured && (
                <span className="text-primary-foreground bg-primary absolute -top-3 left-8 rounded-md px-2.5 py-0.5 font-mono text-xs">
                  {m['landing.pricing.popular']()}
                </span>
              )}

              <h3 className="text-foreground text-lg font-semibold">
                {tPlan(`${key}.name`)}
              </h3>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-foreground text-5xl font-semibold tracking-[-0.03em]">
                  {tPlan(`${key}.price`)}
                </span>
                {tPlan(`${key}.interval`) && (
                  <span className="text-muted-foreground font-mono text-sm">
                    {tPlan(`${key}.interval`)}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                {tPlan(`${key}.description`)}
              </p>

              <ul className="border-border mt-8 space-y-3 border-t pt-6">
                {[1, 2, 3, 4].map((n) => {
                  const label = tPlan(`${key}.feature_${n}`);
                  if (!label) return null;
                  return (
                    <li key={n} className="flex items-center gap-2.5 text-sm">
                      <Check className="text-primary size-4 shrink-0" />
                      <span className="text-foreground/90">{label}</span>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/vector-editor"
                className={cn(
                  buttonVariants({ variant: featured ? 'default' : 'outline' }),
                  'mt-8 h-10 w-full gap-2 rounded-lg text-sm font-medium'
                )}
              >
                {tPlan(`${key}.cta`)}
                {featured && <ArrowRight className="size-4" />}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground mt-8 text-center font-mono text-xs">
          {m['landing.pricing.note']()}
        </p>
      </div>
    </section>
  );
}

function tPlan(key: string) {
  return tDynamic(`landing.pricing.${key}`);
}
