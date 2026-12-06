import { CtaBand, PageHead, SectionHead, TripRow } from '@/components/Bits';
import { trips } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Trip desk' };

export default async function PackagesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  const how = ar
    ? ['الحد الأدنى شخصان', 'الإلغاء مجاني حتى 3 أيام', 'الدفع عند الوصول', 'المرشد بالعربية والإنجليزية', 'المجموعة حتى 8 أشخاص']
    : [
        'Two people minimum',
        'Free cancellation up to 3 days',
        'Pay on arrival',
        'Guide in Arabic and English',
        'Groups up to 8',
      ];

  return (
    <>
      <PageHead
        locale={locale}
        eyebrow={ar ? 'مكتب الرحلات' : 'The trip desk'}
        title={ar ? 'إقامة مع يوم مرشد' : 'Stay plus a guided day'}
        text={
          ar
            ? 'أربع رحلات نرتبها من الفندق: سيوة والأقصر والبحر الأحمر وويك إند في المدينة. الأسعار تجريبية للفرد وتشمل التنقلات والمرشد.'
            : 'Four trips we run from the hotel: Siwa, Luxor, the Red Sea, and a weekend in town. Sample prices per person, transfers and guides included.'
        }
      />

      <section className="band tight">
        <div className="wrap">
          <div className="trips">
            {trips.map((trip, i) => (
              <TripRow key={trip.slug} trip={trip} locale={locale} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead
            idx="01"
            title={ar ? 'كيف نعمل' : 'How it works'}
            side={ar ? 'مرشدون محليون، مجموعات صغيرة.' : 'Local guides, small groups.'}
          />
          <div className="split">
            <div className="prose">
              <p>
                {ar
                  ? 'كل رحلة تبدأ من الفندق: نأخذك من الباب ونعيدك إليه. المجموعات من 2 إلى 8، والمرشد يتحدث العربية والإنجليزية. الأسعار تشمل التنقل والمرشد والدخول، ولا تشمل ما تشتريه بنفسك.'
                  : 'Every trip starts at the hotel: we collect you at the door and bring you back. Groups run from 2 to 8, and the guide speaks Arabic and English. Prices cover transport, the guide and entry fees, not what you buy for yourself.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                {ar
                  ? 'البرامج هنا أمثلة مكتوبة للقالب. الفندق الحقيقي يضع المواعيد ونقاط اللقاء بدقة، ويحدّث الأسعار كل موسم.'
                  : 'The itineraries here are written as examples for the template. A real hotel would list exact times, meeting points and seasonal prices.'}
              </p>
            </div>
            <ul className="checklist" style={{ gridTemplateColumns: '1fr' }}>
              {how.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        locale={locale}
        href="/inquiry"
        title={ar ? 'اسأل عن رحلة' : 'Ask about a trip'}
        text={
          ar
            ? 'أخبرنا بالرحلة والتواريخ وعدد الأشخاص، ونرد بالتوفر.'
            : 'Tell us which trip, your dates and how many of you there are, and we reply with availability.'
        }
      />
    </>
  );
}
