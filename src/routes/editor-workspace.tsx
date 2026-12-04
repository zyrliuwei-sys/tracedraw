import { createFileRoute } from '@tanstack/react-router';
import { renderToStaticMarkup } from 'react-dom/server';

import { envConfigs } from '@/config';
import { m } from '@/paraglide/messages.js';

export const Route = createFileRoute('/editor-workspace')({
  server: {
    handlers: {
      GET: () => {
        const title = m['editor.frame.title']({ appName: envConfigs.app_name });
        const html = renderToStaticMarkup(
          <html lang="en">
            <head>
              <meta charSet="utf-8" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1, viewport-fit=cover"
              />
              <meta name="robots" content="noindex" />
              <title>{title}</title>
              <link rel="icon" href="/favicon.svg" />
              <link rel="stylesheet" href="/trace-editor/workspace.css" />
            </head>
            <body>
              <canvas id="tracedraw" tabIndex={0} aria-label={title} />
              <div id="loading">
                <p id="loading-status" role="status">
                  {m['editor.frame.loading']()}
                </p>
                <p id="loading-error" role="alert" hidden>
                  {m['editor.frame.load_error']()}
                </p>
                <noscript>{m['editor.frame.javascript_required']()}</noscript>
              </div>
              <script type="module" src="/trace-editor/start.js" />
            </body>
          </html>
        );

        return new Response(`<!doctype html>${html}`, {
          headers: { 'Content-Type': 'text/html; charset=utf-8' },
        });
      },
    },
  },
});
