import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../src/i18n/routing';
import '../../src/style.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'Scale Lab — system design you can watch',
  description: 'Interactive system design lessons with animated diagrams.',
  icons: { icon: '/favicon.svg' },
};

export function generateStaticParams() {
  return routing.locales.map((lang) => ({ lang }));
}

const themeScript = `try {
  var saved = JSON.parse(localStorage.getItem('stl:theme'));
  var dark = saved ? saved === 'dark' : true;
  if (dark) document.documentElement.dataset.theme = 'dark';
} catch (e) { document.documentElement.dataset.theme = 'dark'; }`;

export default async function LocaleLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(routing.locales, lang)) notFound();
  setRequestLocale(lang);
  const messages = await getMessages({ locale: lang });
  return <html lang={lang} suppressHydrationWarning className={`${inter.variable} ${jetbrainsMono.variable}`}><head>
    <script dangerouslySetInnerHTML={{ __html: themeScript }} />
  </head><body><NextIntlClientProvider locale={lang} messages={messages}>{children}</NextIntlClientProvider></body></html>;
}
