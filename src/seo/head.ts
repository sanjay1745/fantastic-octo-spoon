import { formatAddressLines, type Location, openLocations } from '../data/locations'
import { founding } from '../data/about'
import { site } from '../data/site'
import { absoluteUrl, asset } from '../lib/url'

export interface PageMeta {
  /** Page title without the brand suffix. Omit on the home page. */
  title?: string
  description: string
  /** Route path, e.g. '/memberships' */
  path: string
  /** Path in /public for the Open Graph image (see scripts/og-images.mjs) */
  image?: string
  /** Describes the Open Graph image */
  imageAlt?: string
  noindex?: boolean
  /** Send visitors straight to this URL (meta refresh in the pre-rendered HTML). It also becomes the canonical URL. */
  redirect?: string
  /** Extra JSON-LD objects for this page */
  jsonLd?: object[]
}

const DEFAULT_TITLE = `${site.name} | Premium Boutique Gym in Roseville, CA`

export function fullTitle(meta: Pick<PageMeta, 'title'>): string {
  return meta.title ? `${meta.title} | ${site.name}` : DEFAULT_TITLE
}

export function ogImageUrl(meta: Pick<PageMeta, 'image'>): string {
  return `${import.meta.env.VITE_SITE_ORIGIN}${asset(meta.image ?? 'brand/og-default.jpg')}`
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Static <head> tags for a pre-rendered page. */
export function renderHead(meta: PageMeta): string {
  const title = fullTitle(meta)
  const url = absoluteUrl(meta.path)
  const image = ogImageUrl(meta)
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    // A forwarding page points search engines at its destination
    `<link rel="canonical" href="${esc(meta.redirect ?? url)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : '',
    meta.redirect ? `<meta http-equiv="refresh" content="0; url=${esc(meta.redirect)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(meta.imageAlt ?? site.name)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(meta.jsonLd ?? []).map(
      (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
  return tags.filter(Boolean).join('\n    ')
}

/* ---------- JSON-LD ---------- */

export function healthClubJsonLd(l: Location): object {
  const [street] = formatAddressLines(l)
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthClub',
    '@id': `${absoluteUrl(`/locations/${l.slug}`)}#gym`,
    name: openLocations.length > 1 ? `${site.name} ${l.name}` : site.name,
    description: site.description,
    url: absoluteUrl(`/locations/${l.slug}`),
    image: ogImageUrl({}),
    logo: `${import.meta.env.VITE_SITE_ORIGIN}${asset('brand/icon-512.png')}`,
    telephone: `+1-${l.phone}`,
    email: l.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: street,
      addressLocality: l.address.city,
      addressRegion: l.address.region,
      postalCode: l.address.postalCode,
      addressCountry: l.address.country,
    },
    openingHoursSpecification: l.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    founder: { '@type': 'Person', name: site.founder.name },
    sameAs: site.socials.map((s) => s.url),
  }
}

/** Lets Google show "Stoik Gym" as the site name in results. */
export function websiteJsonLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: absoluteUrl('/'),
  }
}

/** Home › Page (› Subpage). Each crumb is [name, path]. */
export function breadcrumbJsonLd(crumbs: [string, string][]): object {
  const all: [string, string][] = [['Home', '/'], ...crumbs]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  }
}

const gymRef = (l: Location) => ({ '@id': `${absoluteUrl(`/locations/${l.slug}`)}#gym` })

/** Coaching services and the coaching team, tied to the gym. No prices: coaching is priced at a consultation. */
export function coachingJsonLd(
  l: Location,
  services: { name: string; description: string }[],
  team: { name: string; role: string }[],
  lead: { name: string; title: string },
): object[] {
  const area = { '@type': 'City', name: `${l.address.city}, ${l.address.region}` }
  return [
    ...services.map((s) => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: s.name,
      name: `${s.name} at ${site.name}`,
      description: s.description,
      provider: gymRef(l),
      areaServed: area,
      url: absoluteUrl('/coaching'),
    })),
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: lead.name,
      jobTitle: 'Founder, Team Stoik',
      description: lead.title,
      worksFor: gymRef(l),
    },
    ...team.map((c) => ({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: c.name,
      jobTitle: c.role,
      worksFor: gymRef(l),
    })),
  ]
}

/** The personal training service, for its own landing page: the city plus the nearby cities members come from. */
export function personalTrainingJsonLd(l: Location, description: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Personal training',
    name: `Personal training at ${site.name} ${l.name}`,
    description,
    provider: gymRef(l),
    areaServed: [l.address.city, ...(l.nearby ?? [])].map((name) => ({ '@type': 'City', name: `${name}, ${l.address.region}` })),
    url: absoluteUrl('/personal-training'),
  }
}

/** A coach's profile page: the coach as a Person working at the gym. */
export function coachJsonLd(l: Location, c: { name: string; slug: string; headline: string; specialties: string[]; image: string | null }): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: c.name,
    jobTitle: 'Personal trainer',
    description: c.headline,
    knowsAbout: c.specialties,
    worksFor: gymRef(l),
    url: absoluteUrl(`/coaches/${c.slug}`),
    ...(c.image ? { image: ogImageUrl({ image: c.image }) } : {}),
  }
}

/** Membership and pass prices (regular prices from data), as an offer catalog for the gym. */
export function membershipsJsonLd(l: Location, plans: { name: string; price: number; cadence: 'month' | 'once'; summary: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${site.name} memberships and passes`,
    url: absoluteUrl('/memberships'),
    itemListElement: plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      description: p.summary,
      price: p.price,
      priceCurrency: 'USD',
      offeredBy: gymRef(l),
      ...(p.cadence === 'month'
        ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', unitCode: 'MON' } }
        : {}),
    })),
  }
}

export function organizationJsonLd(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: absoluteUrl('/'),
    logo: `${import.meta.env.VITE_SITE_ORIGIN}${asset('brand/icon-512.png')}`,
    email: site.email,
    foundingDate: founding.date,
    founder: { '@type': 'Person', name: site.founder.name },
    sameAs: site.socials.map((s) => s.url),
  }
}
