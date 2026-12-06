import { CtaBand, Ledger, PageHead, RoomRow, SectionHead } from '@/components/Bits';
import { facts, rooms } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export default async function RoomsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <PageHead
        locale={locale}
        eyebrow={ar ? 'الإقامة' : 'Staying'}
        title={ar ? 'غرفتان، إفطار مشمول' : 'Two rooms, breakfast included'}
        text={
          ar
            ? 'غرفتان فقط في البيت، بأسعار تجريبية بالجنيه المصري لليلة. الإفطار والواي فاي والمسبح مشمولة في الاثنتين.'
            : 'Two room types in the house, with sample rates in Egyptian pounds per night. Breakfast, Wi-Fi and the pool come with both.'
        }
      />

      <section className="band tight">
        <div className="wrap">
          <div className="rooms">
            {rooms.map((room, i) => (
              <RoomRow key={room.slug} room={room} locale={locale} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="band tight">
        <div className="wrap">
          <SectionHead idx="01" title={ar ? 'في كل غرفة' : 'In every room'} />
          <div className="split">
            <div className="prose">
              <p>
                {ar
                  ? 'كل الغرف فيها مكيف ومياه ساخنة وواي فاي، وأبواب إغلاق معتمة، وشبابيك تفتح. المناشف ومستحضرات الاستحمام في الحمام، وماء الشرب عند الاستقبال.'
                  : 'Every room has air conditioning, hot water, Wi-Fi, blackout shutters and windows that open. Towels and soap are in the bathroom, and drinking water is at the desk.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                {ar
                  ? 'الغرف في ثلاثة طوابق، ولا يوجد مصعد. أخبرنا إن كنت تفضل الطابق الأول ونحجز لك غرفة هناك.'
                  : 'The rooms sit on three floors and there is no lift. Tell us if you would rather be on the first floor and we will hold a room there.'}
              </p>
            </div>
            <Ledger
              rows={[
                { k: ar ? 'الوصول' : 'Check-in', v: '15:00' },
                { k: ar ? 'المغادرة' : 'Check-out', v: '12:00' },
                { k: ar ? 'الإفطار' : 'Breakfast', v: '7:00 - 10:30' },
                { k: ar ? 'الإلغاء' : 'Cancellation', v: ar ? '3 أيام' : '3 days' },
              ]}
              big
            />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead idx="02" title={ar ? 'معلومات مفيدة' : 'Good to know'} />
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
        title={ar ? 'تحقق من التواريخ' : 'Check your dates'}
        text={ar ? 'أرسل التواريخ ونرد بالتوفر والسعر في نفس اليوم.' : 'Send your dates and we reply with availability and a price the same day.'}
      />
    </>
  );
}
