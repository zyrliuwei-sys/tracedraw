import { tDynamic } from '@/core/i18n/dynamic';
import { m } from '@/paraglide/messages.js';

const STEPS = [1, 2, 3];

export function HowItWorks() {
  return (
    <section id="how" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground mb-4 text-xs tracking-[0.2em] uppercase">
            {m['landing.how.eyebrow']()}
          </p>
          <h2 className="text-foreground font-serif text-4xl font-normal tracking-tight text-balance sm:text-5xl">
            {m['landing.how.title']()}
          </h2>
          <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-lg">
            {m['landing.how.description']()}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step}
              className="border-border relative flex flex-col gap-4 rounded-2xl border border-dashed p-8"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-semibold text-white">
                {step}
              </span>
              <h3 className="text-foreground text-lg font-medium">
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
