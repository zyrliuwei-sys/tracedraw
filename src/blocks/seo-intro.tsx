import { tDynamic } from '@/core/i18n/dynamic';
import { Link } from '@/core/i18n/navigation';
import { m } from '@/paraglide/messages.js';
import { ToolLinks } from '@/components/tool-links';

const KEYWORDS = [
  'tracedraw online',
  'online vector editor',
  'cdr viewer online',
  'cdr editor online',
  'cdr to svg',
  'cdr to pdf',
  'cdr to png',
  'free coreldraw alternative',
];

export function SeoIntro() {
  return (
    <section className="border-border/70 border-t px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="max-w-2xl">
            <h2 className="text-foreground text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-4xl">
              {m['landing.seo.title']()}
            </h2>
            <div className="text-muted-foreground mt-6 space-y-4 text-[15px] leading-7">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <p key={n}>
                  <ToolLinks text={tDynamic(`landing.seo.p${n}`)} />
                </p>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/vector-editor"
                className="text-primary text-sm font-semibold underline underline-offset-4"
              >
                {m['landing.seo.cta']()} →
              </Link>
            </div>
          </div>

          <aside className="border-border rounded-xl border p-6 lg:sticky lg:top-24 lg:self-start">
            <p className="text-muted-foreground mb-4 font-mono text-xs tracking-wide uppercase">
              {m['landing.seo.keywords_label']()}
            </p>
            <ul className="flex flex-wrap gap-2">
              {KEYWORDS.map((k) => (
                <li
                  key={k}
                  className="text-muted-foreground border-border bg-card rounded-md border px-2.5 py-1 font-mono text-xs"
                >
                  <ToolLinks text={k} />
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
