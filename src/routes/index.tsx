import { createFileRoute } from '@tanstack/react-router';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';
import { getLocale, localizeUrl } from '@/paraglide/runtime.js';
import { CTA } from '@/blocks/cta';
import { FAQ } from '@/blocks/faq';
import { Features } from '@/blocks/features';
import { Footer } from '@/blocks/footer';
import { Header } from '@/blocks/header';
import { Hero } from '@/blocks/hero';
import { HowItWorks } from '@/blocks/how-it-works';
import { SeoIntro } from '@/blocks/seo-intro';
import { SupportWidget } from '@/blocks/support-widget';
import { Ticker } from '@/blocks/ticker';
import { Tools } from '@/blocks/tools';

/**
 * TraceDraw AI — online vector graphics editor & CDR tool suite.
 */
function HomePage() {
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
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <SupportWidget />
    </div>
  );
}

export const Route = createFileRoute('/')({
  loader: () => ({ locale: getLocale() }),
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    const canonical = localizeUrl(`${envConfigs.app_url}/`, { locale }).href;
    const title = m['common.metadata.title']({}, { locale });
    const description = m['landing.meta.description']({}, { locale });
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: canonical },
        { property: 'og:site_name', content: envConfigs.app_name },
        { property: 'og:locale', content: locale },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
      ],
      links: [{ rel: 'canonical', href: canonical }],
    };
  },
  component: HomePage,
});
