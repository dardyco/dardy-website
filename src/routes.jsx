import Home, { PLANS } from './App.jsx'
import { AuditPage, CostPage } from './pages.jsx'

export const SITE = 'https://dardy.co'

const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'Dardy',
  url: `${SITE}/`,
  email: 'hello@dardy.co',
  description: 'Dardy tests Shopify stores against WCAG 2.2 Level AA by hand and fixes the theme code.',
  knowsAbout: ['Web accessibility', 'WCAG 2.2', 'Shopify themes', 'Screen reader testing'],
}

const num = (s) => s.replace(/[^0-9.]/g, '')

const SERVICE = {
  '@type': 'Service',
  '@id': `${SITE}/#service`,
  name: 'Shopify accessibility audit and fixes',
  serviceType: 'Web accessibility audit',
  provider: { '@id': `${SITE}/#org` },
  areaServed: { '@type': 'Country', name: 'United States' },
  url: `${SITE}/shopify-accessibility-audit/`,
  offers: PLANS.map((p) => {
    const [low, high] = p.price.split('–').map(num)
    const offer = { '@type': 'Offer', name: p.name, description: p.pitch, url: `${SITE}/#pricing` }
    if (high) return { ...offer, priceSpecification: { '@type': 'PriceSpecification', minPrice: low, maxPrice: high, priceCurrency: 'USD' } }
    if (p.unit === 'per month') return { ...offer, priceSpecification: { '@type': 'UnitPriceSpecification', price: low, priceCurrency: 'USD', unitText: 'month' } }
    return { ...offer, price: low, priceCurrency: 'USD' }
  }),
}

const crumbs = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` },
  ],
})

export const ROUTES = [
  {
    path: '/',
    updated: '2026-12-16',
    title: 'Shopify Accessibility Audits & Theme Fixes | Dardy',
    description:
      'Dardy tests Shopify stores against WCAG 2.2 AA by hand, fixes the theme code, and keeps it clean. Get 3 real errors from your store, free.',
    Component: Home,
    schema: [ORG, { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Dardy', url: `${SITE}/`, publisher: { '@id': `${SITE}/#org` } }, SERVICE],
  },
  {
    path: '/shopify-accessibility-audit/',
    updated: '2026-12-16',
    title: 'Shopify Accessibility Audit: What We Test and Fix | Dardy',
    description:
      'A manual WCAG 2.2 AA audit of your Shopify store: 5 key pages, keyboard and screen reader tests, and a report with the fix for each error. $390.',
    Component: AuditPage,
    schema: [ORG, SERVICE, crumbs('Shopify accessibility audit', '/shopify-accessibility-audit/')],
  },
  {
    path: '/shopify-accessibility-audit-cost/',
    updated: '2026-12-16',
    title: 'Shopify Accessibility Audit Cost: Real Prices (2026) | Dardy',
    description:
      'What a Shopify accessibility audit costs in 2026, with published prices, what changes the price, and 6 questions to ask before you pay.',
    Component: CostPage,
    schema: [ORG, crumbs('Shopify accessibility audit cost', '/shopify-accessibility-audit-cost/')],
  },
]

export function findRoute(pathname) {
  const clean = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/')
  return ROUTES.find((r) => r.path === clean) || ROUTES[0]
}
