import { Link } from '@/core/i18n/navigation';
import { TOOLS } from '@/content/tools';

const toolPathsByName = new Map(
  TOOLS.map(({ name, slug }) => [name.toLowerCase(), `/${slug}`])
);
const toolNames = new RegExp(
  `\\b(${TOOLS.map(({ name }) => name).join('|')})\\b`,
  'gi'
);

export function ToolLinks({ text }: { text: string }) {
  return text.split(toolNames).map((part, index) => {
    const href = toolPathsByName.get(part.toLowerCase());
    return href ? (
      <Link
        key={index}
        href={href}
        className="text-primary underline underline-offset-4"
      >
        {part}
      </Link>
    ) : (
      part
    );
  });
}
