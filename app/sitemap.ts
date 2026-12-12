import type { MetadataRoute } from 'next';
import { marketingSitemap } from './seo-policy';

export default function sitemap(): MetadataRoute.Sitemap {
  return marketingSitemap();
}
