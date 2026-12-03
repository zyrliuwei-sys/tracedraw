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
      className="border-border/70 border-t px-4 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="text-foreground text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
            {m['landing.features.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            {m['landing.features.description']()}
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ key, icon: Icon }, i) => (
            <div key={key} className="flex gap-5">
              <div className="flex flex-col items-center gap-3">
                <span className="text-primary border-border flex size-11 items-center justify-center rounded-md border">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="text-muted-foreground font-mono text-[11px]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-foreground text-base font-semibold">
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
