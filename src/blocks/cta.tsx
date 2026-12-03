import { ArrowRight } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { buttonVariants } from '@/components/ui/button';

export function CTA() {
  return (
    <section className="px-4 pb-24 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600 to-indigo-600 px-6 py-14 text-center text-white sm:px-10 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15), transparent 40%)',
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl">
              {m['landing.cta.headline']()}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {m['landing.cta.subheadline']()}
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                href="/vector-editor"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'secondary' }),
                  'text-foreground h-12 gap-2 rounded-full bg-white px-8 hover:bg-white/90'
                )}
              >
                {m['landing.cta.button']()}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
