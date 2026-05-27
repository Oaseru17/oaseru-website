'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'oaseru.dev' },
    { href: '/blog', label: 'Blog' },
    { href: '/audit', label: 'Audit Me' },
    { href: '/tools', label: 'Tools' },
  ];

  return (
    <nav className="flex items-center justify-between mb-5">
      <Link href="/" className="text-base text-white font-normal hover:text-[#ff0066] transition-colors">
        oaseru.dev
      </Link>
      <div className="flex items-center gap-6">
        {links.slice(1).map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm uppercase tracking-wider font-medium transition-colors ${
              pathname === link.href || pathname.startsWith(link.href + '/')
                ? 'text-white'
                : 'text-[#999] hover:text-white'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
