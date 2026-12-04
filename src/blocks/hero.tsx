import { ArrowRight } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { TraceEditor } from '@/components/trace-editor';
import { buttonVariants } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-16 pb-16 sm:pt-24 sm:pb-24">
      {/* Drafting grid + soft cobalt wash */}
      <div
        aria-hidden="true"
        className="drafting-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl space-y-7 text-center">
          {/* Mono eyebrow — the drafting/coordinate signature */}
          <p className="text-muted-foreground font-mono text-xs tracking-[0.22em] uppercase">
            {m['landing.hero.eyebrow']()}
          </p>

          <h1 className="text-foreground text-5xl leading-[0.98] font-semibold tracking-[-0.03em] text-balance sm:text-7xl">
            {m['landing.hero.headline']()}
          </h1>

          <p className="text-muted-foreground mx-auto max-w-xl text-lg leading-relaxed">
            {m['landing.hero.subheadline']()}
          </p>

          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <Link
              href="/vector-editor"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-12 w-full gap-2 rounded-lg px-8 sm:w-auto'
              )}
            >
              {m['landing.hero.cta']()}
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/#tools"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'h-12 w-full gap-2 rounded-lg px-8 sm:w-auto'
              )}
            >
              {m['landing.hero.secondary']()}
            </Link>
          </div>

          <p className="text-muted-foreground font-mono text-xs tracking-wide">
            {m['landing.hero.privacy']()}
          </p>
        </div>

        {/* The product — the editor, framed like a drafting table */}
        <div className="mx-auto mt-14 max-w-5xl sm:mt-20">
          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
            {m['editor.frame.intro']()}
          </p>
          <TraceEditor />
        </div>
      </div>
    </section>
  );
}
