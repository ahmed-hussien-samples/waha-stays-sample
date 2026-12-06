'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LocaleSwitch } from '@/components/LocaleSwitch';
import { ThemeToggle } from '@/components/ThemeToggle';
import type { Bi, Locale } from '@/lib/i18n';

const t = (v: Bi, locale: Locale) => v[locale];

export function Header({
  locale,
  nav,
  name,
  place,
  cta,
  menu,
}: {
  locale: Locale;
  nav: { href: string; label: Bi }[];
  name: Bi;
  place: Bi;
  cta: string;
  menu: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const link = (href: string) => `/${locale}${href}`;
  const active = (href: string) => pathname === link(href) || pathname.startsWith(`${link(href)}/`);

  return (
    <header className="site-head">
      <div className="wrap bar">
        <Link href={`/${locale}`} className="mark" onClick={() => setOpen(false)}>
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <rect x="0.5" y="0.5" width="25" height="25" fill="none" stroke="currentColor" />
            <path d="M0.5 18.5h25M13 0.5v25" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="13" cy="13" r="3.4" fill="currentColor" />
          </svg>
          <span>
            <span className="word">{t(name, locale)}</span>
            <span className="place">{t(place, locale)}</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Main">
          {nav.map((item, i) => (
            <Link key={item.href} href={link(item.href)} data-active={active(item.href)}>
              <span className="n">{`0${i + 1}`}</span>
              {t(item.label, locale)}
            </Link>
          ))}
        </nav>

        <div className="tools">
          <ThemeToggle dark={locale === 'ar' ? 'ليلي' : 'Dark'} light={locale === 'ar' ? 'نهاري' : 'Light'} />
          <LocaleSwitch locale={locale} label={locale === 'en' ? 'ع' : 'EN'} />
          <Link className="btn small hide-sm" href={link('/inquiry')}>
            {cta}
          </Link>
          <button type="button" className="tool burger" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? 'x' : menu}
          </button>
        </div>
      </div>

      {open && (
        <div className="navpanel">
          {nav.map((item, i) => (
            <Link key={item.href} href={link(item.href)} onClick={() => setOpen(false)}>
              {t(item.label, locale)}
              <span className="n">{`0${i + 1}`}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
