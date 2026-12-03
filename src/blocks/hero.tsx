import { ArrowRight, ShieldCheck } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { envConfigs } from '@/config';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { TraceEditor } from '@/components/trace-editor';
import { buttonVariants } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-16 pb-16 sm:pt-24 sm:pb-20">
      {/* Soft violet aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-[-20%] left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.16),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase">
            {envConfigs.app_name}
          </p>
          <h1 className="text-foreground font-serif text-4xl leading-[1.08] font-normal tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {m['landing.hero.headline']()}
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg leading-relaxed sm:text-xl">
            {m['landing.hero.subheadline']()}
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
            <Link
              href="/vector-editor"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-12 w-full gap-2 rounded-full px-8 sm:w-auto'
              )}
            >
              {m['landing.hero.cta']()}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/#tools"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'h-12 w-full gap-2 rounded-full px-8 sm:w-auto'
              )}
            >
              {m['landing.hero.secondary']()}
            </Link>
          </div>

          <p className="text-muted-foreground flex items-center justify-center gap-2 text-sm">
            <ShieldCheck className="size-4 text-emerald-500" />
            {m['landing.hero.privacy']()}
          </p>
        </div>

        {/* Live editor — the product itself, front and center */}
        <div className="mx-auto mt-12 max-w-5xl sm:mt-16">
          <TraceEditor />
        </div>
      </div>
    </section>
  );
}
