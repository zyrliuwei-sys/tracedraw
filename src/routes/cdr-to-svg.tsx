import { createFileRoute } from '@tanstack/react-router';

import { TOOLS_BY_SLUG } from '@/content/tools';

import { toolPageRouteOptions } from './-tool-page';

export const Route = createFileRoute('/cdr-to-svg')(
  toolPageRouteOptions(TOOLS_BY_SLUG.get('cdr-to-svg')!)
);
