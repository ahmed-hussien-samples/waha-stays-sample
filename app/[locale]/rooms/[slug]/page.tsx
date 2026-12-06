import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, Ledger, PageHead, RoomRow } from '@/components/Bits';
import { money, rooms } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => rooms.map((room) => ({ locale, slug: room.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  return {
    title: room.title[locale],
    description: room.text[locale],
  };
}

export default async function RoomPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();
  const other = rooms.find((r) => r.slug !== room.slug);

  const rateRows = [
    { k: ar ? 'السعة' : 'Sleeps', v: String(room.sleeps) },
    { k: ar ? 'المساحة' : 'Size', v: room.size },
    { k: ar ? 'الإطلالة' : 'View', v: room.view[locale] },
    { k: ar ? 'الوصول' : 'Check-in', v: '15:00' },
    { k: ar ? 'المغادرة' : 'Check-out', v: '12:00' },
  ];

  return (
    <>
      <PageHead
        locale={locale}
        crumb={ar ? 'كل الغرف' : 'All rooms'}
        crumbHref="/rooms"
        eyebrow={room.tag[locale]}
        title={room.title[locale]}
        text={room.text[locale]}
      />

      <div className="wrap">
        <div className="detail">
          <div>
            <img src={room.img} alt={room.title[locale]} style={{ width: '100%', marginBottom: 34 }} />

            {room.paras.map((p, i) => (
              <p key={i} style={{ fontSize: 16.5, color: 'var(--ink-soft)' }}>
                {p[locale]}
              </p>
            ))}

            <h2>{ar ? 'في الغرفة' : 'In the room'}</h2>
            <ul className="checklist">
              {room.includes.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>

            <h2>{ar ? 'تفاصيل الإقامة' : 'The stay'}</h2>
            <Ledger rows={rateRows} />

            <h2>{ar ? 'صور' : 'Photographs'}</h2>
            <div className="gal">
              {room.gallery.map((g, i) => (
                <figure key={`${g.src}-${i}`} className={i === 0 ? 'wide' : undefined}>
                  <img src={g.src} alt={g.alt[locale]} loading="lazy" />
                  <figcaption>{g.alt[locale]}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <aside className="ratecard">
            <span className="micro">{ar ? 'السعر لليلة' : 'Rate per night'}</span>
            <p className="price">{money(room.rate, locale)}</p>
            <p className="per">{ar ? 'شامل الإفطار والواي فاي' : 'Breakfast and Wi-Fi included'}</p>
            <Ledger rows={rateRows} />
            <Link className="btn" href={`/${locale}/inquiry`}>
              {ar ? 'اسأل عن التوفر' : 'Ask about dates'}
            </Link>
            <p className="fine">
              {ar
                ? 'إلغاء مجاني حتى 3 أيام قبل الوصول. سعر تجريبي لقالب.'
                : 'Free cancellation up to 3 days before arrival. Sample rate for a template.'}
            </p>
          </aside>
        </div>
      </div>

      {other ? (
        <section className="band tight">
          <div className="wrap">
            <div className="rooms">
              <RoomRow room={other} locale={locale} />
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        locale={locale}
        href="/inquiry"
        title={ar ? 'احجز هذه الغرفة' : 'Hold this room'}
        text={
          ar
            ? 'أرسل التواريخ وعدد النزلاء ونرد بالتوفر والسعر.'
            : 'Send your dates and how many of you there are, and we reply with availability and a price.'
        }
      />
    </>
  );
}
