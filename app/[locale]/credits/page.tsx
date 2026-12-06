import { PageHead } from '@/components/Bits';
import { credits } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata = { title: 'Image credits' };

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const ar = locale === 'ar';

  return (
    <>
      <PageHead
        locale={locale}
        eyebrow={ar ? 'مصادر' : 'Credits'}
        title={ar ? 'مصادر الصور والخطوط' : 'Photographs and type'}
        text={
          ar
            ? 'كل الصور من ويكيميديا كومنز بترخيص حر، مذكورة هنا مع المؤلف والترخيص. الخطوط من Google Fonts برخصة مفتوحة.'
            : 'All photographs come from Wikimedia Commons under free licences, listed here with their author and licence. Typefaces are from Google Fonts under open licences.'
        }
      />

      <section className="band tight">
        <div className="wrap">
          <div className="faq">
            {credits.map((c) => (
              <details key={c.file}>
                <summary>
                  {c.file} · {c.title}
                </summary>
                <p>
                  {c.author} · {c.license} ·{' '}
                  <a href={c.url} target="_blank" rel="noreferrer" style={{ borderBottom: '1px solid var(--line)' }}>
                    Wikimedia Commons
                  </a>
                </p>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 30, color: 'var(--ink-soft)', fontSize: 14, maxWidth: '70ch' }}>
            {ar
              ? 'الخطوط: Newsreader و Public Sans للإنجليزية، و El Messiri و Readex Pro للعربية. القالب محتوى تجريبي بالكامل.'
              : 'Typefaces: Newsreader and Public Sans for English, El Messiri and Readex Pro for Arabic. The template is entirely sample content.'}
          </p>
        </div>
      </section>
    </>
  );
}
