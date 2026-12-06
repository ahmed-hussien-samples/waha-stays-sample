import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

export function BookingStrip({ locale }: { locale: Locale }) {
  const cells =
    locale === 'ar'
      ? [
          { k: 'الوصول', v: 'من 15:00' },
          { k: 'المغادرة', v: 'حتى 12:00' },
          { k: 'الغرف', v: '24 غرفة' },
          { k: 'مكتب الرحلات', v: '8:00 - 20:00' },
        ]
      : [
          { k: 'Check-in', v: 'From 15:00' },
          { k: 'Check-out', v: 'By 12:00' },
          { k: 'Rooms', v: '24 in the house' },
          { k: 'Trip desk', v: '8:00 - 20:00' },
        ];
  return (
    <div className="strip">
      <div className="wrap">
        <div className="grid">
          {cells.map((c) => (
            <div className="cell" key={c.k}>
              <span className="micro">{c.k}</span>
              <strong>{c.v}</strong>
            </div>
          ))}
          <div className="go">
            <Link className="btn small" href={`/${locale}/inquiry`}>
              {locale === 'ar' ? 'أرسل استفساراً' : 'Send an inquiry'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
