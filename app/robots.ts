import type { MetadataRoute } from 'next';
import { marketingRobotsFile } from './seo-policy';

export default function robots(): MetadataRoute.Robots {
  return marketingRobotsFile();
}
