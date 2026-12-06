import { InquiryForm } from '@/components/InquiryForm';
import { Ledger, PageHead, SectionHead } from '@/components/Bits';
import { faqs, site } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Inquiry' };

export default async function InquiryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <PageHead
        locale={locale}
        eyebrow={ar ? 'استفسار' : 'Inquiry'}
        title={ar ? 'أرسل استفساراً' : 'Send an inquiry'}
        text={
          ar
            ? 'أخبرنا بالتواريخ وما تريده. نرد بالتوفر والسعر في نفس اليوم، من 8:00 إلى 20:00.'
            : 'Tell us your dates and what you would like. We reply with availability and a price the same day, between 8:00 and 20:00.'
        }
      />

      <section className="band tight">
        <div className="wrap">
          <div className="detail">
            <div>
              <InquiryForm locale={locale} />
            </div>
            <aside className="ratecard">
              <span className="micro">{ar ? 'أو تواصل مباشرة' : 'Or reach us directly'}</span>
              <p className="price" style={{ fontSize: 20, marginTop: 14 }}>
                {ar ? 'الاستقبال 24 ساعة' : 'Front desk, 24 hours'}
              </p>
              <Ledger
                rows={[
                  { k: ar ? 'الهاتف' : 'Phone', v: site.phone },
                  { k: ar ? 'البريد' : 'Email', v: site.email },
                  { k: ar ? 'العنوان' : 'Address', v: ar ? '2 طريق المثال' : '2 Sample Road' },
                  { k: ar ? 'مكتب الرحلات' : 'Trip desk', v: '8:00 - 20:00' },
                ]}
              />
              <p className="fine">
                {ar
                  ? 'هذا قالب تجريبي: النموذج لا يرسل شيئاً، والهاتف والبريد وهميان.'
                  : 'This is a sample template: the form sends nothing, and the phone and email are fictional.'}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead idx="01" title={ar ? 'أسئلة شائعة' : 'Questions'} />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q.en}>
                <summary>{f.q[locale]}</summary>
                <p>{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
