import type { Metadata } from 'next';
import '../../styles/globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { site } from '@/lib/content';
import { isLocale, locales, type Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: 'Waha Stays — A small hotel and a trip desk in Alexandria',
    template: '%s — Waha Stays',
  },
  description:
    'Twenty-four rooms in a restored 1932 house two streets from the corniche, with a trip desk that arranges Siwa, Luxor, the Red Sea and the old town. Sample hotel template.',
};

const themeScript = `try{var q=new URLSearchParams(location.search).get('theme');if(q==='dark'||q==='light'){localStorage.setItem('waha-theme',q)}var t=localStorage.getItem('waha-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300;6..72,400;6..72,500;6..72,600&family=Public+Sans:wght@300;400;500;600;700&family=El+Messiri:wght@400;500;600;700&family=Readex+Pro:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header
          locale={locale}
          nav={site.nav}
          name={site.name}
          place={site.place}
          cta={locale === 'ar' ? 'تحقق من التواريخ' : 'Check dates'}
          menu={locale === 'ar' ? 'القائمة' : 'Menu'}
        />
        <main>{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
