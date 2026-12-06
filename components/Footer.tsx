import Link from 'next/link';
import { credits, rooms, site, trips } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const l = (href: string) => `/${locale}${href}`;
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="word">{site.name[locale]}</p>
            <p style={{ color: 'var(--ink-soft)', fontSize: 14, maxWidth: '30ch', marginTop: 10 }}>
              {site.tagline[locale]}
            </p>
          </div>
          <div>
            <h4>{locale === 'ar' ? 'الغرف' : 'Rooms'}</h4>
            <ul>
              {rooms.map((r) => (
                <li key={r.slug}>
                  <Link href={l(`/rooms/${r.slug}`)}>{r.title[locale]}</Link>
                </li>
              ))}
              <li>
                <Link href={l('/rooms')}>{locale === 'ar' ? 'كل الغرف' : 'All rooms'}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{locale === 'ar' ? 'مكتب الرحلات' : 'Trip desk'}</h4>
            <ul>
              {trips.map((t) => (
                <li key={t.slug}>
                  <Link href={l(`/packages/${t.slug}`)}>{t.title[locale]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{locale === 'ar' ? 'تواصل' : 'Contact'}</h4>
            <ul>
              <li>{site.address[locale]}</li>
              <li dir="ltr" style={{ textAlign: locale === 'ar' ? 'right' : 'left' }}>
                {site.phone}
              </li>
              <li>{site.email}</li>
              <li style={{ whiteSpace: 'pre-line', color: 'var(--ink-soft)' }}>{site.desk[locale]}</li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <span>
            {locale === 'ar'
              ? 'قالب تجريبي. المحتوى والأسعار والصور لأغراض العرض فقط.'
              : 'Sample template. Content, rates and photos are for demonstration only.'}
          </span>
          <span style={{ display: 'flex', gap: 18 }}>
            <Link href={l('/credits')}>{locale === 'ar' ? 'مصادر الصور' : 'Image credits'}</Link>
            <span>
              {credits.length} {locale === 'ar' ? 'صورة' : 'photographs'}
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
