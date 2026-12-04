import {
  ArrowUpRight,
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
    <section id="tools" className="px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <h2 className="text-foreground text-4xl font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
            {m['landing.tools.title']()}
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            {m['landing.tools.description']()}
          </p>
        </div>

        <div className="border-border bg-border grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => {
            const Icon = ICONS[tool.slug] ?? Shapes;
            return (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group bg-background hover:bg-accent/40 relative flex flex-col gap-5 p-6 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-primary border-border bg-card flex size-10 items-center justify-center rounded-md border">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span className="text-muted-foreground font-mono text-[11px] tracking-wide uppercase">
                    {tDynamic(CATEGORY_LABEL[tool.category])}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-foreground flex items-center gap-1.5 text-lg font-semibold">
                    {tool.name}
                    <ArrowUpRight className="text-muted-foreground size-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {tDynamic(
                      `landing.tools.${tool.slug.replaceAll('-', '_')}.description`
                    )}
                  </p>
                </div>
                <span className="text-primary mt-auto font-mono text-xs">
                  {`/${tool.slug}`}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
