import Link from 'next/link';
import { money, type Room, type Trip } from '@/lib/content';
import type { Bi, Locale } from '@/lib/i18n';

export function SectionHead({ idx, title, side }: { idx: string; title: string; side?: string }) {
  return (
    <div className="shead">
      <span className="idx">{idx}</span>
      <h2>{title}</h2>
      <span className="fill" />
      {side ? <span className="side">{side}</span> : null}
    </div>
  );
}

export function Ledger({ rows, big }: { rows: { k: string; v: string }[]; big?: boolean }) {
  return (
    <dl className={`ledger${big ? ' big' : ''}`}>
      {rows.map((r) => (
        <div className="lrow" key={r.k}>
          <dt>{r.k}</dt>
          <span className="dots" />
          <dd>{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PageHead({
  eyebrow,
  title,
  text,
  crumb,
  crumbHref,
  locale,
}: {
  eyebrow: string;
  title: string;
  text: string;
  crumb?: string;
  crumbHref?: string;
  locale: Locale;
}) {
  return (
    <div className="phead">
      <div className="wrap">
        {crumb && crumbHref ? (
          <div className="crumb micro" style={{ marginBottom: 18 }}>
            <Link href={`/${locale}${crumbHref}`}>{crumb}</Link>
          </div>
        ) : null}
        <div className="row">
          <div>
            <span className="micro">{eyebrow}</span>
            <h1>{title}</h1>
          </div>
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
}

export function RoomRow({ room, locale, flip }: { room: Room; locale: Locale; flip?: boolean }) {
  return (
    <article className={`roomrow${flip ? ' flip' : ''}`}>
      <div className="shot">
        <img src={room.img} alt={room.title[locale]} loading="lazy" />
      </div>
      <div className="body">
        <span className="micro">{room.tag[locale]}</span>
        <h3>{room.title[locale]}</h3>
        <p>{room.text[locale]}</p>
        <div className="meta">
          <span>
            {locale === 'ar' ? 'من ' : 'From '}
            <b>{money(room.rate, locale)}</b>
            {locale === 'ar' ? ' / ليلة' : ' / night'}
          </span>
          <span>
            {locale === 'ar' ? 'المساحة ' : 'Size '}
            <b>{room.size}</b>
          </span>
          <span>
            {locale === 'ar' ? 'الإطلالة ' : 'View '}
            <b>{room.view[locale]}</b>
          </span>
        </div>
        <Link className="link-u" href={`/${locale}/rooms/${room.slug}`}>
          {locale === 'ar' ? 'تفاصيل الغرفة' : 'Room details'}
        </Link>
      </div>
    </article>
  );
}

export function TripRow({ trip, locale, index }: { trip: Trip; locale: Locale; index: number }) {
  return (
    <Link className="trip" href={`/${locale}/packages/${trip.slug}`}>
      <span className="no">{String(index + 1).padStart(2, '0')}</span>
      <img className="thumb" src={trip.img} alt={trip.title[locale]} loading="lazy" />
      <div>
        <h3>{trip.title[locale]}</h3>
        <p className="sub">
          {trip.meta[locale]} · {trip.text[locale]}
        </p>
      </div>
      <div className="price">
        <strong>{money(trip.price, locale)}</strong>
        <span>{locale === 'ar' ? 'للفرد' : 'per person'}</span>
      </div>
    </Link>
  );
}

export function CtaBand({ locale, title, text, href }: { locale: Locale; title: string; text: string; href: string }) {
  return (
    <section className="ctaband">
      <div className="wrap inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn light" href={`/${locale}${href}`}>
          {locale === 'ar' ? 'أرسل استفساراً' : 'Send an inquiry'}
        </Link>
      </div>
    </section>
  );
}

export const pick = (v: Bi, locale: Locale) => v[locale];
