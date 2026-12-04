import { m } from '@/paraglide/messages.js';
import { SiteHeader } from '@/components/site-header';

export function Header() {
  const navLinks = [
    { href: '/#tools', label: m['landing.nav.tools']() },
    { href: '/#features', label: m['landing.nav.features']() },
  ];

  return (
    <SiteHeader
      navLinks={navLinks}
      cta={{ href: '/vector-editor', label: m['landing.nav.open_editor']() }}
    />
  );
}
