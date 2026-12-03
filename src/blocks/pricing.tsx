import { ArrowRight, Check } from 'lucide-react';

import { tDynamic } from '@/core/i18n/dynamic';
import { Link } from '@/core/i18n/navigation';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { buttonVariants } from '@/components/ui/button';

type Plan = {
  key: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  { key: 'free' },
  { key: 'pro', featured: true },
  { key: 'credits' },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-border/70 border-t px-4 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground mb-4 text-xs tracking-[0.2em] uppercase">
            {m['landing.pricing.eyebrow']()}
          </p>
          <h2 className="text-foreground font-serif text-4xl font-normal tracking-tight text-balance sm:text-5xl">
            {m['landing.pricing.title']()}
          </h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-lg">
            {m['landing.pricing.description']()}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {PLANS.map(({ key, featured }) => (
            <div
              key={key}
              className={cn(
                'border-border relative flex flex-col rounded-2xl border p-8',
                featured
                  ? 'ring-foreground/10 bg-card shadow-lg ring-1 shadow-violet-600/5'
                  : 'bg-background'
              )}
            >
              {featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 px-3 py-1 text-xs font-medium text-white">
                  {m['landing.pricing.popular']()}
                </span>
              )}

              <h3 className="text-foreground text-lg font-medium">
                {tPlan(`${key}.name`)}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-foreground font-serif text-5xl tracking-tight">
                  {tPlan(`${key}.price`)}
                </span>
                {tPlan(`${key}.interval`) && (
                  <span className="text-muted-foreground text-sm">
                    {tPlan(`${key}.interval`)}
                  </span>
                )}
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                {tPlan(`${key}.description`)}
              </p>

              <ul className="mt-8 space-y-3">
                {[1, 2, 3, 4].map((n) => {
                  const label = tPlan(`${key}.feature_${n}`);
                  if (!label) return null;
                  return (
                    <li key={n} className="flex items-center gap-2.5 text-sm">
                      <Check className="text-muted-foreground size-4 shrink-0" />
                      <span className="text-foreground/90">{label}</span>
                    </li>
                  );
                })}
              </ul>

              <Link
                href={featured ? '/vector-editor' : '/vector-editor'}
                className={cn(
                  buttonVariants({ variant: featured ? 'default' : 'outline' }),
                  'mt-8 h-10 w-full gap-2 rounded-full text-sm font-medium'
                )}
              >
                {tPlan(`${key}.cta`)}
                {featured && <ArrowRight className="size-4" />}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground mt-8 text-center text-sm">
          {m['landing.pricing.note']()}
        </p>
      </div>
    </section>
  );
}

function tPlan(key: string) {
  return tDynamic(`landing.pricing.${key}`);
}
