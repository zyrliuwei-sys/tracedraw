import { ArrowRight } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { buttonVariants } from '@/components/ui/button';

export function CTA() {
  return (
    <section className="px-4 pb-24 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="bg-primary relative overflow-hidden rounded-2xl px-6 py-16 text-center sm:px-10 sm:py-20">
          {/* Node crosshair markers — the drafting signature */}
          <div
            aria-hidden="true"
            className="text-primary-foreground/25 pointer-events-none absolute inset-0"
          >
            <svg className="absolute top-6 left-8 size-8" viewBox="0 0 32 32">
              <circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" />
              <path
                d="M16 0v10M16 22v10M0 16h10M22 16h10"
                stroke="currentColor"
              />
            </svg>
            <svg
              className="absolute right-8 bottom-6 size-8"
              viewBox="0 0 32 32"
            >
              <circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" />
              <path
                d="M16 0v10M16 22v10M0 16h10M22 16h10"
                stroke="currentColor"
              />
            </svg>
          </div>

          <div className="relative">
            <h2 className="text-primary-foreground mx-auto max-w-3xl text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
              {m['landing.cta.headline']()}
            </h2>
            <p className="text-primary-foreground/85 mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
              {m['landing.cta.subheadline']()}
            </p>
            <div className="mt-9 flex justify-center">
              <Link
                href="/vector-editor"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'secondary' }),
                  'bg-background text-foreground hover:bg-background/90 h-12 gap-2 rounded-lg px-8'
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
