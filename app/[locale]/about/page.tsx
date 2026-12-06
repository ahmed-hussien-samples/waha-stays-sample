import { CtaBand, Ledger, PageHead, SectionHead } from '@/components/Bits';
import { facts, numbers, rules } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'The house' };

const gallery = [
  { src: '/img/hero.jpg', alt: { en: 'The pool', ar: 'المسبح' } },
  { src: '/img/r1.jpg', alt: { en: 'The breakfast room', ar: 'غرفة الإفطار' } },
  { src: '/img/r5.jpg', alt: { en: 'The lobby lounge', ar: 'ردهة الاستقبال' } },
  { src: '/img/r2.jpg', alt: { en: 'Canopy suite', ar: 'الجناح' } },
  { src: '/img/r4.jpg', alt: { en: 'Twin room', ar: 'غرفة بسريرين' } },
];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <PageHead
        locale={locale}
        eyebrow={ar ? 'البيت' : 'The house'}
        title={ar ? 'مكان صغير بإيقاع هادئ' : 'A small place with an easy pace'}
        text={
          ar
            ? '24 غرفة ومسبح وتراس ومكتب رحلات، في بيت من 1932 على شارعين من الكورنيش. كل ما هنا محتوى تجريبي.'
            : '24 rooms, a pool, a terrace and a trip desk, in a 1932 house two streets from the corniche. Everything here is sample content.'
        }
      />

      <section className="band tight">
        <div className="wrap">
          <div className="numbers">
            {numbers.map((n) => (
              <div className="num" key={n.label.en}>
                <strong>{n.value}</strong>
                <span>{n.label[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead idx="01" title={ar ? 'الحكاية' : 'The story'} />
          <div className="split">
            <div className="prose">
              <p>
                {ar
                  ? 'اشترت العائلة البيت عام 1932، وسكنته ثلاثة أجيال. عندما انتقل آخرهم إلى القاهرة، بقيت الغرف مغلقة سنتين قبل أن نبدأ الترميم. أبقينا السلالم الحجرية والبلاط الأصلي في الردهة، وغيّرنا كل ما لا يمكن إصلاحه.'
                  : 'The family bought the house in 1932 and three generations lived in it. When the last of them moved to Cairo the rooms sat closed for two years before we started the restoration. We kept the stone staircase and the tiles in the lobby, and replaced what could not be saved.'}
              </p>
              <p>
                {ar
                  ? 'فتحنا الفندق عام 2019 بأربع وعشرين غرفة. المطبخ صغير ويطبخ ما يكفي فقط: إفطار محلي وقاري، وغداء للنزلاء عند الطلب، ولا مطعم مساءً.'
                  : 'We opened with twenty-four rooms in 2019. The kitchen is small and cooks only what it needs: a local and continental breakfast, lunch for guests on request, and no dinner service.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                {ar
                  ? 'مكتب الرحلات بدأ كمذكرة صغيرة عند الاستقبال، والآن يعمل مع مرشدين في سيوة والأقصر والبحر الأحمر. الأسماء والأسعار في هذا القالب وهمية.'
                  : 'The trip desk began as a notebook at reception, and now works with guides in Siwa, Luxor and on the Red Sea. The names and prices in this template are fictional.'}
              </p>
            </div>
            <Ledger
              rows={[
                { k: ar ? 'العنوان' : 'Address', v: ar ? '2 طريق المثال' : '2 Sample Road' },
                { k: ar ? 'المدينة' : 'City', v: ar ? 'الإسكندرية' : 'Alexandria' },
                { k: ar ? 'الهاتف' : 'Phone', v: '+20 100 000 0004' },
                { k: ar ? 'البريد' : 'Email', v: 'hello@example.com' },
                { k: ar ? 'الاستقبال' : 'Front desk', v: ar ? '24 ساعة' : '24 hours' },
              ]}
              big
            />
          </div>
        </div>
      </section>

      <section className="band tight">
        <div className="wrap">
          <SectionHead idx="02" title={ar ? 'في البيت' : 'In the house'} />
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

      <section className="band">
        <div className="wrap">
          <SectionHead idx="03" title={ar ? 'صور' : 'Photographs'} />
          <div className="gal">
            {gallery.map((g, i) => (
              <figure key={g.src} className={i === 0 ? 'wide' : undefined}>
                <img src={g.src} alt={g.alt[locale]} loading="lazy" />
                <figcaption>{g.alt[locale]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band tight">
        <div className="wrap">
          <SectionHead idx="04" title={ar ? 'قواعد البيت' : 'House rules'} />
          <ul className="checklist" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {rules.map((r) => (
              <li key={r.en}>{r[locale]}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        locale={locale}
        href="/inquiry"
        title={ar ? 'تعال واقعد معنا' : 'Come and stay'}
        text={
          ar
            ? 'أرسل التواريخ ونرد بالتوفر والسعر، ونرتب المطار والرحلات معك.'
            : 'Send your dates and we reply with availability and a price, then arrange the airport and any trips with you.'
        }
      />
    </>
  );
}
