import Home, { PLANS } from './App.jsx'
import { AboutPage, AgencyPage, AuditPage, CostPage } from './pages.jsx'

export const SITE = 'https://dardy.co'

const FOUNDER = {
  '@type': 'Person',
  '@id': `${SITE}/about/#eldi`,
  name: 'Eldi Halili',
  jobTitle: 'Founder',
  url: `${SITE}/about/`,
  worksFor: { '@id': `${SITE}/#org` },
  knowsAbout: ['Web accessibility', 'WCAG 2.2', 'Shopify themes'],
}

const ORG = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'Dardy',
  url: `${SITE}/`,
  logo: `${SITE}/favicon.svg`,
  email: 'hello@dardy.co',
  founder: { '@id': `${SITE}/about/#eldi` },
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

const guide = (headline, path) => ({
  '@type': 'Article',
  headline,
  url: `${SITE}${path}`,
  mainEntityOfPage: `${SITE}${path}`,
  image: `${SITE}/og.png`,
  datePublished: '2026-12-16',
  dateModified: '2026-12-21',
  author: { '@id': `${SITE}/about/#eldi` },
  publisher: { '@id': `${SITE}/#org` },
})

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
    updated: '2026-12-21',
    title: 'Shopify Accessibility Audits & Theme Fixes | Dardy',
    description:
      'Dardy tests Shopify stores against WCAG 2.2 AA by hand, fixes the theme code, and keeps it clean. Get 3 real errors from your store, free.',
    Component: Home,
    schema: [ORG, FOUNDER, { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Dardy', url: `${SITE}/`, publisher: { '@id': `${SITE}/#org` } }, SERVICE],
  },
  {
    path: '/shopify-accessibility-audit/',
    updated: '2026-12-21',
    title: 'Shopify Accessibility Audit: What We Test and Fix | Dardy',
    description:
      'A manual WCAG 2.2 AA audit of your Shopify store: 5 key pages, keyboard and screen reader tests, and a report with the fix for each error. $390.',
    Component: AuditPage,
    schema: [ORG, FOUNDER, SERVICE, crumbs('Shopify accessibility audit', '/shopify-accessibility-audit/')],
  },
  {
    path: '/shopify-accessibility-audit-cost/',
    updated: '2026-12-21',
    title: 'Shopify Accessibility Audit Cost: Real Prices (2026) | Dardy',
    description:
      'What a Shopify accessibility audit costs in 2026, with published prices, what changes the price, and 6 questions to ask before you pay.',
    Component: CostPage,
    schema: [ORG, FOUNDER, guide('How much does a Shopify accessibility audit cost?', '/shopify-accessibility-audit-cost/'), crumbs('Shopify accessibility audit cost', '/shopify-accessibility-audit-cost/')],
  },
  {
    path: '/shopify-agencies/',
    updated: '2026-12-21',
    title: 'White-Label Accessibility Audits for Shopify Agencies | Dardy',
    description:
      'Offer WCAG 2.2 accessibility audits and theme fixes under your own name. Dardy does the work, the client stays yours. First client site audited free.',
    Component: AgencyPage,
    schema: [
      ORG,
      FOUNDER,
      {
        '@type': 'Service',
        name: 'White-label Shopify accessibility audits',
        serviceType: 'Web accessibility audit',
        provider: { '@id': `${SITE}/#org` },
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', name: 'Shopify agencies' },
        url: `${SITE}/shopify-agencies/`,
      },
      crumbs('For agencies', '/shopify-agencies/'),
    ],
  },
  {
    path: '/about/',
    updated: '2026-12-21',
    title: 'About Eldi Halili, Founder of Dardy | Shopify Accessibility',
    description:
      'Eldi Halili tests Shopify stores for accessibility by hand and fixes the theme code. See who does the work, how, and what to expect.',
    Component: AboutPage,
    schema: [
      ORG,
      FOUNDER,
      { '@type': 'ProfilePage', url: `${SITE}/about/`, mainEntity: { '@id': `${SITE}/about/#eldi` } },
      crumbs('About', '/about/'),
    ],
  },
]

export function findRoute(pathname) {
  const clean = pathname.replace(/index\.html$/, '').replace(/\/*$/, '/')
  return ROUTES.find((r) => r.path === clean) || ROUTES[0]
}
