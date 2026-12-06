import Link from 'next/link';
import { BookingStrip } from '@/components/BookingStrip';
import { CtaBand, Ledger, RoomRow, SectionHead, TripRow } from '@/components/Bits';
import { facts, notes, rooms, site, trips } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  const houseFacts = [
    { k: ar ? 'الغرف' : 'Rooms', v: '24' },
    { k: ar ? 'سنة البناء' : 'Built', v: '1932' },
    { k: ar ? 'آخر ترميم' : 'Restored', v: '2019' },
    { k: ar ? 'المشي إلى البحر' : 'Walk to the sea', v: ar ? '6 دقائق' : '6 minutes' },
    { k: ar ? 'الإفطار' : 'Breakfast', v: '7:00 - 10:30' },
    { k: ar ? 'مكتب الرحلات' : 'Trip desk', v: '8:00 - 20:00' },
  ];

  return (
    <>
      <section className="hero">
        <div className="frame">
          <img src="/img/hero.jpg" alt={ar ? 'مسبح الفندق في الصباح' : 'The pool in the morning'} />
        </div>
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="plate">
            <span className="micro">
              {ar ? 'إقامة بوتيك · 24 غرفة · الإسكندرية' : 'Boutique stay · 24 rooms · Alexandria'}
            </span>
            <h1>{ar ? 'غرف هادئة ورحلات محلية وإقامة سهلة' : 'Quiet rooms, local trips, an easy stay'}</h1>
            <p>
              {ar
                ? 'أقم معنا ونرتب الباقي: استقبال من المطار ورحلات يومية وتأخير في المغادرة عند الإمكان. بيت من 1932 على شارعين من الكورنيش.'
                : 'Stay with us and we arrange the rest: airport pickup, day trips, and a late checkout when the room allows. A 1932 house two streets from the corniche.'}
            </p>
            <div className="acts">
              <Link className="btn" href={`/${locale}/inquiry`}>
                {ar ? 'أرسل استفساراً' : 'Send an inquiry'}
              </Link>
              <Link className="btn ghost" href={`/${locale}/rooms`}>
                {ar ? 'شاهد الغرف' : 'See the rooms'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingStrip locale={locale} />

      <section className="band">
        <div className="wrap">
          <SectionHead
            idx="01"
            title={ar ? 'البيت' : 'The house'}
            side={ar ? 'غرفتان، كل واحدة بمزاجها.' : 'Two room types, each with its own mood.'}
          />
          <div className="split">
            <div className="prose">
              <p>
                {ar
                  ? 'بُني البيت عام 1932 لأسرة تعمل في القطن، وظل سكنياً حتى ترميمه عام 2019. أبقينا السلالم والبلاط الأصلي وأضفنا حمامات جديدة ومسبحاً في الفناء الخلفي.'
                  : 'The house was built in 1932 for a family in the cotton trade, and stayed a home until we restored it in 2019. We kept the staircase and the original tiles, and added new bathrooms and a pool in the back courtyard.'}
              </p>
              <p>
                {ar
                  ? 'اليوم فيه 24 غرفة، وفريق من 18 شخصاً، ومكتب رحلات صغير يرسل النزلاء إلى سيوة والأقصر والبحر الأحمر، أو يمشي معهم في المدينة القديمة ليوم واحد.'
                  : 'Today it holds 24 rooms, a team of 18, and a small trip desk that sends guests to Siwa, Luxor and the Red Sea, or walks with them through the old town for a day.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                {ar
                  ? 'كل ما في هذا الموقع محتوى تجريبي لقالب فندق: الأسماء والأسعار والآراء للعرض فقط.'
                  : 'Everything on this site is sample content for a hotel template: names, rates and guest notes are for demonstration only.'}
              </p>
            </div>
            <div>
              <Ledger rows={houseFacts} big />
            </div>
          </div>
        </div>
      </section>

      <section className="band tight">
        <div className="wrap">
          <SectionHead
            idx="02"
            title={ar ? 'الغرف' : 'Rooms'}
            side={ar ? 'الإفطار والواي فاي والمسبح مشمولة.' : 'Breakfast, Wi-Fi and the pool are included.'}
          />
          <div className="rooms">
            {rooms.map((room, i) => (
              <RoomRow key={room.slug} room={room} locale={locale} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            idx="03"
            title={ar ? 'مكتب الرحلات' : 'The trip desk'}
            side={ar ? 'الأسعار للفرد وتشمل التنقلات والمرشد.' : 'Prices per person, transfers and guides included.'}
          />
          <div className="trips">
            {trips.map((trip, i) => (
              <TripRow key={trip.slug} trip={trip} locale={locale} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="band tight">
        <div className="wrap">
          <SectionHead idx="04" title={ar ? 'آراء النزلاء' : 'Guest notes'} side={ar ? 'نماذج تجريبية.' : 'Sample entries.'} />
          <div className="notes">
            {notes.map((n, i) => (
              <div className="note" key={i}>
                <blockquote>{n.quote[locale]}</blockquote>
                <span className="who">
                  {n.who[locale]} · {n.role[locale]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead idx="05" title={ar ? 'معلومات مفيدة' : 'Good to know'} />
          <div className="facts">
            {facts.map((f) => (
              <div className="fact" key={f.title.en}>
                <h4>{f.title[locale]}</h4>
                <p>{f.text[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        href="/inquiry"
        title={ar ? 'جاهز لاختيار التواريخ؟' : 'Ready to pick dates?'}
        text={
          ar
            ? `أرسل استفساراً ونرد بالتوفر والسعر. أو اتصل بالاستقبال على ${site.phone}.`
            : `Send an inquiry and we reply with availability and a price. Or call the desk on ${site.phone}.`
        }
      />
    </>
  );
}
