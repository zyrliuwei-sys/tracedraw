import { tDynamic } from '@/core/i18n/dynamic';
import { m } from '@/paraglide/messages.js';

const STEPS = [1, 2, 3];

export function HowItWorks() {
  return (
    <section id="how" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="text-foreground text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
            {m['landing.how.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            {m['landing.how.description']()}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step}
              className="border-border bg-card relative flex flex-col gap-4 rounded-xl border p-7"
            >
              <span className="text-primary font-mono text-sm font-medium">
                {`0${step}`}
              </span>
              <span className="text-foreground/15 font-mono text-5xl leading-none">
                {String(step).padStart(2, '0')}
              </span>
              <h3 className="text-foreground text-lg font-semibold">
                {tDynamic(`landing.how.step_${step}.title`)}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {tDynamic(`landing.how.step_${step}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
