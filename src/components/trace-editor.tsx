'use client';

import { useState } from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';

import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';

/**
 * The open-source TraceDraw editor, compiled to WebAssembly, runs entirely in
 * the browser. We embed the official hosted build; the editor (and any file it
 * opens) never leaves the user's device — nothing is uploaded to our servers.
 *
 * The iframe loads immediately so the editor is usable as soon as the page is
 * open. To self-host (fully offline, on your own domain), build the upstream
 * `web/` target and point TRACE_EDITOR_URL at your own static copy.
 */
export const TRACE_EDITOR_URL = 'https://tracedraw.github.io/tracedraw/';

/**
 * A framed embed of the TraceDraw editor, loaded immediately and usable in
 * place. A spinner shows until the editor finishes loading, and an
 * "Open in new tab" link is always available as a fallback.
 */
export function TraceEditor({
  className,
  title,
  height = 'min(72vh, 720px)',
}: {
  className?: string;
  /** Window title shown in the frame's title bar. */
  title?: string;
  height?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn(
        'border-border/70 bg-card overflow-hidden rounded-2xl border shadow-2xl shadow-black/5',
        className
      )}
    >
      {/* Window chrome */}
      <div className="border-border/70 bg-muted/60 flex items-center gap-3 border-b px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="bg-background text-muted-foreground mx-auto flex min-w-0 items-center gap-2 rounded-md px-3 py-1 text-xs">
          <span className="text-foreground/60 truncate">
            {title ?? m['editor.frame.title']()}
          </span>
        </div>
        <a
          href={TRACE_EDITOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground flex shrink-0 items-center gap-1 text-xs transition-colors"
        >
          {m['editor.frame.open_new']()}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      {/* Body — the editor loads immediately and is usable in place */}
      <div className="bg-background relative" style={{ height }}>
        {!loaded && (
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-3">
            <Loader2 className="text-muted-foreground size-6 animate-spin" />
            <span className="text-muted-foreground text-sm">
              {m['editor.frame.loading']()}
            </span>
          </div>
        )}
        <iframe
          src={TRACE_EDITOR_URL}
          title={title ?? m['editor.frame.title']()}
          className="relative z-10 size-full border-0"
          allow="clipboard-read; clipboard-write; fullscreen"
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
