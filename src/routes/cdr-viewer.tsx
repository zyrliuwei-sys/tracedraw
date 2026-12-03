import { createFileRoute } from '@tanstack/react-router';

import { TOOLS_BY_SLUG } from '@/content/tools';

import { toolPageRouteOptions } from './-tool-page';

export const Route = createFileRoute('/cdr-viewer')(
  toolPageRouteOptions(TOOLS_BY_SLUG.get('cdr-viewer')!)
);
