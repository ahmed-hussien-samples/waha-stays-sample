import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, Ledger, PageHead, SectionHead, TripRow } from '@/components/Bits';
import { money, trips } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => trips.map((trip) => ({ locale, slug: trip.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const trip = trips.find((t) => t.slug === slug);
  if (!trip) return {};
  return { title: trip.title[locale], description: trip.text[locale] };
}

export default async function TripPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';
  const trip = trips.find((t) => t.slug === slug);
  if (!trip) notFound();
  const others = trips.filter((t) => t.slug !== trip.slug).slice(0, 3);

  const facts = [
    { k: ar ? 'المدة' : 'Length', v: ar ? `${trip.nights} ليالٍ` : `${trip.nights} nights` },
    { k: ar ? 'السعر للفرد' : 'Per person', v: money(trip.price, locale) },
    { k: ar ? 'حجم المجموعة' : 'Group size', v: ar ? 'من 2 إلى 8' : '2 to 8' },
    { k: ar ? 'الانطلاق' : 'Departs', v: ar ? 'من الفندق' : 'From the hotel' },
    { k: ar ? 'الإلغاء' : 'Cancellation', v: ar ? '3 أيام' : '3 days' },
  ];

  return (
    <>
      <PageHead
        locale={locale}
        crumb={ar ? 'مكتب الرحلات' : 'Trip desk'}
        crumbHref="/packages"
        eyebrow={trip.meta[locale]}
        title={trip.title[locale]}
        text={trip.text[locale]}
      />

      <div className="wrap">
        <img
          src={trip.img}
          alt={trip.title[locale]}
          style={{ width: '100%', aspectRatio: '21 / 9', objectFit: 'cover', marginTop: 40 }}
        />
        <div className="detail">
          <div>
            <p style={{ fontSize: 17, color: 'var(--ink-soft)' }}>{trip.intro[locale]}</p>

            <h2>{ar ? 'ما يشمله السعر' : 'What the price covers'}</h2>
            <ul className="checklist">
              {trip.includes.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>

            <h2>{ar ? 'البرنامج' : 'Day by day'}</h2>
            <ol className="days">
              {trip.days.map((day, i) => (
                <li className="day" key={i}>
                  <span className="lbl">{day.label[locale]}</span>
                  <h4>{day.title[locale]}</h4>
                  <p>{day.text[locale]}</p>
                </li>
              ))}
            </ol>

            <p style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 10 }}>
              {ar
                ? 'برنامج تجريبي مكتوب للقالب. المواعيد ونقاط اللقاء توضع هنا في فندق حقيقي.'
                : 'A sample itinerary written for the template. Exact times and meeting points would go here at a real hotel.'}
            </p>
          </div>

          <aside className="ratecard">
            <span className="micro">{ar ? 'السعر للفرد' : 'Per person'}</span>
            <p className="price">{money(trip.price, locale)}</p>
            <p className="per">{trip.meta[locale]}</p>
            <Ledger rows={facts} />
            <Link className="btn" href={`/${locale}/inquiry`}>
              {ar ? 'اسأل عن هذه الرحلة' : 'Ask about this trip'}
            </Link>
            <p className="fine">
              {ar
                ? 'الدفع عند الوصول. سعر تجريبي لقالب.'
                : 'Pay on arrival. Sample price for a template.'}
            </p>
          </aside>
        </div>
      </div>

      <section className="band tight">
        <div className="wrap">
          <SectionHead idx="01" title={ar ? 'رحلات أخرى' : 'Other trips'} />
          <div className="trips">
            {others.map((t, i) => (
              <TripRow key={t.slug} trip={t} locale={locale} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        href="/inquiry"
        title={ar ? 'أضف هذه الرحلة إلى إقامتك' : 'Add this trip to your stay'}
        text={
          ar
            ? 'اذكر اسم الرحلة والتواريخ في الاستفسار ونرد بالتوفر.'
            : 'Name the trip and your dates in the inquiry and we reply with availability.'
        }
      />
    </>
  );
}
