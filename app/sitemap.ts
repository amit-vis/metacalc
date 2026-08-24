import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://metacalc.in';

  // आपके सभी कैलकुलेटर्स और पेजों के रूट्स
  const routes = [
    '',
    '/pipe-weight-calculator',
    '/plate-weight-calculator',
    '/round-bar-weight-calculator',
    '/flat-bar-weight-calculator',
    '/angle-weight-calculator',
    '/bolt-weight-calculator',
    '/channel-weight-calculator',
    '/beam-weight-calculator',
    '/density-chart',
    '/is-808-steel-table',
    "/square-bar-weight-calculator",
    "/tmt-bar-weight-calculator",
    "/ms-pipe-weight-chart"
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}