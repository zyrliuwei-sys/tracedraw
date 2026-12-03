import { m } from '@/paraglide/messages.js';
import { SiteHeader } from '@/components/site-header';

export function Header() {
  const navLinks = [
    { href: '/#tools', label: m['landing.nav.tools']() },
    { href: '/#features', label: m['landing.nav.features']() },
    // { href: '/pricing', label: m['landing.nav.pricing']() },
    // { href: '/blog', label: m['landing.nav.blog']() },
  ];

  return (
    <SiteHeader
      navLinks={navLinks}
      cta={{ href: '/vector-editor', label: m['landing.nav.open_editor']() }}
    />
  );
}
