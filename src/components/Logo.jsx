'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Play triangle on a wave, in a sea-blue tile (same drawing as public/brand/marinios-mark.svg). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0e5a78" />
      <path d="M24 15l22 13-22 13z" fill="#fff" />
      <path d="M10 51c5-6 9-6 14 0s9 6 14 0 9-6 16 0" fill="none" stroke="#ff9d5c" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** Marinios IPTV logo, links to the homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Marinios IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Marinios</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
