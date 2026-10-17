import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // ⚠️ CONFIRM YOUR DOMAIN: metacalc.in ya metacalc.in?
  const baseUrl = 'https://www.metacalc.in';

  const routes = [
    // ── Core pages (highest priority) ──
    { path: '',                                priority: 1.0 },
    { path: '/pipe-weight-calculator',         priority: 0.9 },
    { path: '/plate-weight-calculator',        priority: 0.9 },
    { path: '/round-bar-weight-calculator',    priority: 0.9 },
    { path: '/flat-bar-weight-calculator',     priority: 0.9 },
    // ── Structural ──
    { path: '/angle-weight-calculator',        priority: 0.8 },
    { path: '/channel-weight-calculator',      priority: 0.8 },
    { path: '/beam-weight-calculator',         priority: 0.8 },
    { path: '/bolt-weight-calculator',         priority: 0.8 },
    // ── Specialty ──
    { path: '/tmt-bar-weight-calculator',      priority: 0.8 },
    { path: '/square-bar-weight-calculator',   priority: 0.8 },
    { path: '/ms-pipe-weight-chart',           priority: 0.8 },
    // ── Reference ──
    { path: '/metal-density-chart',            priority: 0.7 },
    { path: '/is-808-steel-table',             priority: 0.7 },
    // ── NEW PAGES ──
    { path: '/circle-plate-weight-calculator', priority: 0.8 },
    { path: '/hollow-section-weight-calculator', priority: 0.8 },
    // ── Legal / Info ──
    { path: '/about-us',                       priority: 0.3 },
    { path: '/contact',                        priority: 0.3 },
    { path: '/privacy-policy',                 priority: 0.2 },
    { path: '/disclaimer',                     priority: 0.2 },
     { path: '/privacy-policy',                 priority: 0.2 },
    { path: '/disclaimer',                     priority: 0.2 },
    { path: '/post-requirement',               priority: 0.2 },
    { path: '/refund-policy',                  priority: 0.2 },
    { path: '/sell',                     priority: 0.2 },
    { path: '/signup',                     priority: 0.2 },
     { path: '/signin',                     priority: 0.2 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.priority >= 0.8 ? 'weekly' : 'monthly',
    priority: route.priority,
  }));
}