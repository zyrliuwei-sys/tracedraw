import {
  ArrowRight,
  Eye,
  FileDown,
  FileType2,
  MousePointerClick,
  PenTool,
  Shapes,
  type LucideIcon,
} from 'lucide-react';

import { tDynamic } from '@/core/i18n/dynamic';
import { Link } from '@/core/i18n/navigation';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { TOOLS, type Tool } from '@/content/tools';

const ICONS: Record<string, LucideIcon> = {
  'vector-editor': PenTool,
  'cdr-viewer': Eye,
  'cdr-editor': MousePointerClick,
  'cdr-to-svg': FileType2,
  'cdr-to-pdf': FileDown,
  'cdr-to-png': Shapes,
};

const CATEGORY_LABEL: Record<Tool['category'], string> = {
  edit: 'landing.tools.category_edit',
  view: 'landing.tools.category_view',
  convert: 'landing.tools.category_convert',
};

export function Tools() {
  return (
    <section id="tools" className="px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="text-muted-foreground mb-4 text-xs tracking-[0.2em] uppercase">
            {m['landing.tools.eyebrow']()}
          </p>
          <h2 className="text-foreground font-serif text-4xl font-normal tracking-tight text-balance sm:text-5xl">
            {m['landing.tools.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            {m['landing.tools.description']()}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => {
            const Icon = ICONS[tool.slug] ?? Shapes;
            return (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group border-border bg-card hover:border-foreground/25 relative flex flex-col gap-4 rounded-2xl border p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-sm shadow-violet-600/20">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-muted-foreground text-xs tracking-wide uppercase">
                    {tDynamic(CATEGORY_LABEL[tool.category])}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-foreground flex items-center gap-1.5 font-medium">
                    {tool.name}
                    <ArrowRight className="text-muted-foreground size-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {tDynamic(`landing.tools.${tool.slug}.description`)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <p className="text-muted-foreground mt-8 text-center text-sm">
          {m['landing.tools.footer']()}{' '}
          <Link
            href="/vector-editor"
            className={cn(
              'text-foreground font-medium underline underline-offset-4'
            )}
          >
            {m['landing.tools.footer_link']()}
          </Link>
        </p>
      </div>
    </section>
  );
}
