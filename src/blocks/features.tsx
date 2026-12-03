import {
  FileType2,
  Globe,
  Lock,
  MousePointerClick,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react';

import { tDynamic } from '@/core/i18n/dynamic';
import { m } from '@/paraglide/messages.js';

export function Features() {
  const features: { key: string; icon: LucideIcon }[] = [
    { key: 'open_cdr', icon: FileType2 },
    { key: 'real_vector', icon: MousePointerClick },
    { key: 'private', icon: Lock },
    { key: 'convert', icon: Zap },
    { key: 'no_install', icon: Globe },
    { key: 'free', icon: Sparkles },
  ];

  return (
    <section
      id="features"
      className="border-border/70 border-t px-4 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="text-muted-foreground mb-4 text-xs tracking-[0.2em] uppercase">
            {m['landing.features.eyebrow']()}
          </p>
          <h2 className="text-foreground font-serif text-4xl font-normal tracking-tight text-balance sm:text-5xl">
            {m['landing.features.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            {m['landing.features.description']()}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="group border-border bg-card hover:border-foreground/20 relative flex flex-col gap-4 rounded-2xl border p-6 transition-all hover:shadow-sm"
            >
              <div className="bg-muted text-foreground/80 inline-flex size-10 items-center justify-center rounded-xl transition-colors group-hover:bg-gradient-to-br group-hover:from-violet-600 group-hover:to-indigo-600 group-hover:text-white">
                <Icon className="size-5" strokeWidth={1.75} />
              </div>
              <div className="space-y-2">
                <h3 className="text-foreground font-medium">
                  {tDynamic(`landing.features.${key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tDynamic(`landing.features.${key}.description`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
