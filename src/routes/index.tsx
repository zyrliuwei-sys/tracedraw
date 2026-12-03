import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, locales, localizeUrl } from '@/paraglide/runtime.js';
// import { Blog } from '@/blocks/blog';
import { CTA } from '@/blocks/cta';
import { FAQ } from '@/blocks/faq';
import { Features } from '@/blocks/features';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { Hero } from '@/blocks/hero';
import { HowItWorks } from '@/blocks/how-it-works';
// import { Pricing } from '@/blocks/pricing';
import { SeoIntro } from '@/blocks/seo-intro';
import { SupportWidget } from '@/blocks/support-widget';
import { Ticker } from '@/blocks/ticker';
import { Tools } from '@/blocks/tools';
import { getBlogPostsFn } from '@/content/posts/server';

/**
 * TraceDraw AI — online vector graphics editor & CDR tool suite.
 */
function HomePage() {
  const { posts } = Route.useLoaderData();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${envConfigs.app_url}/#org`,
        name: envConfigs.app_name,
        url: envConfigs.app_url,
        logo: `${envConfigs.app_url}/logo.svg`,
      },
      {
        '@type': 'WebSite',
        '@id': `${envConfigs.app_url}/#website`,
        url: envConfigs.app_url,
        name: envConfigs.app_name,
        publisher: { '@id': `${envConfigs.app_url}/#org` },
      },
    ],
  };

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Tools />
        <Features />
        <HowItWorks />
        <SeoIntro />
        {/* <Pricing /> */}
        <FAQ />
        {/* <Blog posts={posts} /> */}
        <CTA />
      </main>
      <Footer />
      <SupportWidget />
    </div>
  );
}

export const Route = createFileRoute('/')({
  loader: async () => {
    const locale = getLocale();
    const posts = await getBlogPostsFn({ data: { locale, limit: 3 } });
    return { locale, posts };
  },
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const urlFor = (loc: string) =>
      localizeUrl(`${envConfigs.app_url}/`, { locale: loc as any }).href;
    const canonical = urlFor(locale);
    const title = m['common.metadata.title']({}, { locale: locale as any });
    const description = m['landing.meta.description'](
      {},
      { locale: locale as any }
    );
    const ogImage = `${envConfigs.app_url}/logo.svg`;
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: canonical },
        { property: 'og:site_name', content: envConfigs.app_name },
        { property: 'og:image', content: ogImage },
        { property: 'og:locale', content: locale },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: ogImage },
      ],
      links: [
        { rel: 'canonical', href: canonical },
        ...locales.map((loc) => ({
          rel: 'alternate',
          hrefLang: loc,
          href: urlFor(loc),
        })),
        { rel: 'alternate', hrefLang: 'x-default', href: urlFor('en') },
      ],
    };
  },
  component: HomePage,
});
