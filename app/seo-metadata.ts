import type { Metadata } from 'next';
type PageDetails = { title: string; description: string; canonical: string };
export function pageMetadata({title, description, canonical}: PageDetails): Metadata {
  const images = [{ url: '/og-elevn-hq.png', width: 1200, height: 630, alt: 'Elevn — Run the business. Not the chaos.' }];
  return {
    title, description, alternates: { canonical },
    openGraph: { title, description, url: canonical, siteName: 'Elevn', type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images: [images[0].url] },
  };
}
