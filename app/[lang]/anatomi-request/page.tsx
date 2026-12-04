import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import RequestJourney from '../../../components/RequestJourney';
import { routing } from '../../../src/i18n/routing';
import { getPathname } from '../../../src/i18n/navigation';
import type { Locale } from '../../../src/i18n';

export function generateStaticParams() {
  return routing.locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: 'Anatomi request — dari klik hingga layar menyala',
  description: 'Demo interaktif 7 bab: URL, DNS, TLS, HTTP, CDN, cache, response.',
};

export default async function AnatomiRequestPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(routing.locales, lang)) notFound();
  const homeHref = `${getPathname({ locale: lang as Locale, href: '/' }).replace(/\/$/, '')}/`;
  return <RequestJourney homeHref={homeHref} />;
}