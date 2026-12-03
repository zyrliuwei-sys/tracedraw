import type { ComponentType } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { envConfigs } from '@/config';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { getLocale, localizeUrl } from '@/paraglide/runtime.js';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { TraceEditor } from '@/components/trace-editor';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { buttonVariants } from '@/components/ui/button';
import { TOOLS, type Tool } from '@/content/tools';

const HOME: { label: string; href: string } = {
  label: 'Home',
  href: '/',
};

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function ToolPage({ tool }: { tool: Tool }) {
  const related = tool.related
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is Tool => !!t);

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
          <ol className="text-muted-foreground flex items-center gap-2 text-sm">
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
              {tool.name}
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <span className="bg-muted text-muted-foreground border-border mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase">
              {tool.category}
            </span>
            <h1 className="text-foreground font-serif text-4xl leading-[1.1] font-normal tracking-tight text-balance sm:text-5xl">
              {tool.h1}
            </h1>
            <p className="text-muted-foreground mx-auto mt-5 max-w-2xl text-lg leading-relaxed">
              {tool.intro}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#editor"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-12 gap-2 rounded-full px-8'
                )}
              >
                {m['editor.frame.launch']()}
                <ArrowRight className="size-4" />
              </a>
            </div>
            <p className="text-muted-foreground mt-5 flex items-center justify-center gap-2 text-sm">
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
          <TraceEditor title={`${tool.name} — ${envConfigs.app_name}`} />
        </section>

        {/* How to use */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <h2 className="text-foreground font-serif text-3xl font-normal tracking-tight sm:text-4xl">
            {m['tools.page.how_title']()}
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {tool.steps.map((step, i) => (
              <li
                key={i}
                className="border-border bg-card flex flex-col gap-3 rounded-2xl border p-6"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="text-foreground font-medium">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="border-border/70 border-t px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-foreground font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              {m['tools.page.faq_title']()}
            </h2>
            <Accordion className="mt-8 w-full">
              {tool.faq.map((f, i) => (
                <AccordionItem key={i} value={`q${i}`}>
                  <AccordionTrigger className="cursor-pointer py-5 text-left text-base font-medium hover:no-underline">
                    {f.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {f.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Related tools */}
        <section className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-foreground font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              {m['tools.page.related_title']()}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((t) => (
                <Link
                  key={t.slug}
                  href={`/${t.slug}`}
                  className="group border-border bg-card hover:border-foreground/25 flex items-center justify-between gap-3 rounded-xl border p-4 transition-all hover:-translate-y-0.5"
                >
                  <span className="text-foreground font-medium">{t.name}</span>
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
 * data, and the live embedded editor.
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
          { name: 'keywords', content: tool.keywords },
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
