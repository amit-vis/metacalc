import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/saved/', '/_next/'],
      },
    ],
    // ⚠️ CONFIRM YOUR DOMAIN: metacalc.in ya metacalc.in?
    sitemap: 'https://www.metacalc.in/sitemap.xml',
  };
}