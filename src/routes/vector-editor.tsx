import { createFileRoute } from '@tanstack/react-router';

import { TOOLS_BY_SLUG } from '@/content/tools';

import { toolPageRouteOptions } from './-tool-page';

export const Route = createFileRoute('/vector-editor')(
  toolPageRouteOptions(TOOLS_BY_SLUG.get('vector-editor')!)
);
