// Marketing indexing is deliberately fail-closed outside Vercel production.
export const marketingOrigin = 'https://elevnos.com';

export const publicMarketingPaths = [
  '/',
  '/atm',
  '/demo',
  '/pricing',
  '/payment-professionals',
  '/guides/business-operating-system',
  '/guides/invoice-payment-workflow',
  '/resources',
  '/solutions',
  '/terminal',
  '/features/customers',
  '/features/estimates',
  '/features/forms',
  '/features/invoicing',
  '/features/locations',
  '/features/operations',
  '/features/payment-pages',
  '/features/payments',
  '/features/services',
  '/features/text-to-pay',
] as const;

export function isPublicIndexingEnabled(environment = process.env.VERCEL_ENV): boolean {
  return environment === 'production';
}

export function marketingRobots(environment = process.env.VERCEL_ENV) {
  const enabled = isPublicIndexingEnabled(environment);
  return { index: enabled, follow: enabled };
}

export function marketingRobotsFile(environment = process.env.VERCEL_ENV) {
  return isPublicIndexingEnabled(environment)
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: marketingOrigin + '/sitemap.xml' }
    : { rules: { userAgent: '*', disallow: '/' } };
}

export function marketingSitemap(environment = process.env.VERCEL_ENV) {
  return isPublicIndexingEnabled(environment)
    ? publicMarketingPaths.map(path => ({ url: new URL(path, marketingOrigin).href }))
    : [];
}
