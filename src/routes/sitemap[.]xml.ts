import { createFileRoute } from '@tanstack/react-router';

import { serverSiteOrigin } from '@/lib/site-origin';
import { baseLocale } from '@/paraglide/runtime.js';
import { getLocalPosts } from '@/content/posts';
import { TOOLS } from '@/content/tools';

type Entry = {
  path: string;
  lastModified: string;
  changeFrequency: string;
  priority: number;
};

// Update these dates when the corresponding page content changes.
const STATIC_PAGES = [
  { path: '/', lastModified: '2026-12-03' },
  { path: '/pricing', lastModified: '2026-12-03' },
  ...TOOLS.map(({ slug, lastModified }) => ({
    path: `/${slug}`,
    lastModified,
  })),
];

function entryXml(entry: Entry, origin: string): string {
  return [
    '  <url>',
    `    <loc>${origin}${entry.path}</loc>`,
    `    <lastmod>${entry.lastModified}</lastmod>`,
    `    <changefreq>${entry.changeFrequency}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    '  </url>',
  ].join('\n');
}

async function blogEntries(): Promise<Entry[]> {
  const articles = new Map(
    getLocalPosts(baseLocale).map(({ slug, createdAt, updatedAt }) => [
      slug,
      updatedAt ?? createdAt,
    ])
  );

  try {
    const { listPublishedArticles } = await import('@/modules/posts/service');
    for (const row of await listPublishedArticles()) {
      articles.set(
        row.slug,
        new Date(row.updatedAt ?? row.createdAt).toISOString()
      );
    }
  } catch {
    // Database unavailable — keep the local articles in the sitemap.
  }

  return Array.from(articles, ([slug, lastModified]) => ({
    path: `/blog/${encodeURIComponent(slug)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const origin = serverSiteOrigin();
        const entries: Entry[] = [
          ...STATIC_PAGES.map((page) => ({
            ...page,
            changeFrequency: 'weekly',
            priority: page.path === '/' ? 1 : 0.8,
          })),
          ...(await blogEntries()),
        ];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries.map((entry) => entryXml(entry, origin)),
          '</urlset>',
          '',
        ].join('\n');

        return new Response(xml, {
          headers: { 'Content-Type': 'application/xml' },
        });
      },
    },
  },
});
