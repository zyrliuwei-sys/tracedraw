import type { ComponentType } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { envConfigs } from '@/config';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { getLocale, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { ToolLinks } from '@/components/tool-links';
import { TraceEditor } from '@/components/trace-editor';
import { buttonVariants } from '@/components/ui/button';
import { TOOL_SEO } from '@/content/tool-seo';
import { TOOLS, type Tool } from '@/content/tools';

const HOME = { label: 'Home', href: '/' };

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function ToolPage({ tool }: { tool: Tool }) {
  const related = [
    ...TOOLS.filter(({ slug }) => slug !== tool.slug).map(({ name, slug }) => ({
      label: name,
      href: `/${slug}`,
    })),
    HOME,
  ];
  const seo = TOOL_SEO[tool.slug] ?? [];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: HOME.label,
            item: `${envConfigs.app_url}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tool.name,
            item: `${envConfigs.app_url}/${tool.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: tool.faq.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <JsonLd data={structuredData} />
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mx-auto max-w-6xl px-4 pt-6 sm:px-6"
        >
          <ol className="text-muted-foreground flex items-center gap-2 font-mono text-xs">
            <li>
              <Link
                href={HOME.href}
                className="hover:text-foreground transition-colors"
              >
                {HOME.label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground/80" aria-current="page">
              {tool.slug}
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-muted-foreground border-border mb-5 inline-flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-xs tracking-wide uppercase">
              {tool.category}
            </span>
            <h1 className="text-foreground text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
              {tool.h1}
            </h1>
            <p className="text-muted-foreground mx-auto mt-5 max-w-2xl text-lg leading-relaxed">
              <ToolLinks text={tool.intro} />
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#editor"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-12 gap-2 rounded-lg px-8'
                )}
              >
                {m['editor.frame.launch']()}
                <ArrowRight className="size-4" />
              </a>
            </div>
            <p className="text-muted-foreground mt-6 flex items-center justify-center gap-2 text-sm">
              <ShieldCheck className="size-4 text-emerald-500" />
              {m['tools.page.privacy']()}
            </p>
          </div>
        </section>

        {/* Editor */}
        <section
          id="editor"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6"
        >
          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
            {m['editor.frame.intro']()}
          </p>
          <TraceEditor title={`${tool.name} — ${envConfigs.app_name}`} />
        </section>

        {/* Long-form SEO article */}
        {seo.length > 0 && (
          <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
            {seo.map((block, i) => (
              <div
                key={i}
                className="border-border border-t py-10 first:border-t-0 first:pt-0"
              >
                <h2 className="text-foreground text-2xl font-semibold tracking-[-0.01em] sm:text-3xl">
                  {block.heading}
                </h2>
                {'paragraphs' in block ? (
                  <div className="text-muted-foreground mt-4 space-y-4 text-[15px] leading-7">
                    {block.paragraphs.map((p, j) => (
                      <p key={j}>
                        <ToolLinks text={p} />
                      </p>
                    ))}
                  </div>
                ) : (
                  <ul className="text-muted-foreground mt-4 space-y-3 text-[15px] leading-7">
                    {block.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="text-primary mt-2 font-mono text-xs">
                          +
                        </span>
                        <span>
                          <ToolLinks text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* How to use */}
        <section className="border-border/70 border-t px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-foreground text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              {m['tools.page.how_title']()}
            </h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {tool.steps.map((step, i) => (
                <li
                  key={i}
                  className="border-border bg-card flex flex-col gap-3 rounded-xl border p-6"
                >
                  <span className="text-primary font-mono text-sm font-medium">
                    {`0${i + 1}`}
                  </span>
                  <h3 className="text-foreground text-lg font-semibold">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <ToolLinks text={step.description} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-border/70 border-t px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-foreground text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              {m['tools.page.faq_title']()}
            </h2>
            <dl className="divide-border border-border mt-8 divide-y border-y">
              {tool.faq.map(({ question, answer }) => (
                <div key={question} className="py-5">
                  <dt className="text-base font-semibold">{question}</dt>
                  <dd className="text-muted-foreground mt-2 leading-relaxed">
                    <ToolLinks text={answer} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Related tools */}
        <section className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-foreground text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              {m['tools.page.related_title']()}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="group border-border bg-card hover:border-primary/40 flex items-center justify-between gap-3 rounded-lg border p-4 transition-colors"
                >
                  <span className="text-foreground font-medium">{label}</span>
                  <ArrowRight className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/**
 * Shared route options for the six tool pages. Each route file passes its
 * Tool config; this factory wires the SEO head, breadcrumb + FAQ structured
 * data, the live embedded editor, and the long-form SEO article.
 */
export function toolPageRouteOptions(tool: Tool) {
  const canonicalPath = `/${tool.slug}`;
  return {
    loader: () => ({ locale: getLocale() }),
    head: ({ loaderData }: { loaderData?: { locale: string } }) => {
      const locale = loaderData?.locale ?? 'en';
      const canonical = localizeUrl(`${envConfigs.app_url}${canonicalPath}`, {
        locale: locale as ReturnType<typeof getLocale>,
      }).href;
      return {
        meta: [
          { title: tool.metaTitle },
          { name: 'description', content: tool.metaDescription },
          { property: 'og:title', content: tool.metaTitle },
          { property: 'og:description', content: tool.metaDescription },
          { property: 'og:type', content: 'website' },
          { property: 'og:url', content: canonical },
        ],
        links: [{ rel: 'canonical', href: canonical }],
      };
    },
    component: () => <ToolPage tool={tool} />,
  } satisfies {
    loader: () => { locale: string };
    head: (ctx: { loaderData?: { locale: string } }) => object;
    component: ComponentType;
  };
}
