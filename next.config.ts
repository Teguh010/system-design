import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default function config(phase: string): NextConfig {
  // In dev, export mode throws on unknown paths before the router can return 404.
  return withNextIntl({
    ...(phase === PHASE_DEVELOPMENT_SERVER ? {} : { output: 'export' }),
    trailingSlash: true,
  });
}
