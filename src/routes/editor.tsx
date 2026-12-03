import { createFileRoute, redirect } from '@tanstack/react-router';

/**
 * `/editor` is a convenience alias for the canonical vector editor page.
 * Redirect to `/vector-editor` so there is a single crawlable URL.
 */
export const Route = createFileRoute('/editor')({
  beforeLoad: () => {
    throw redirect({ to: '/vector-editor', replace: true });
  },
});
