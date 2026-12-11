import type { ReactNode } from 'react'
import { clubs, coachingTiers, personalTraining, teamLead } from './data/coaching'
import { challenge } from './data/challenge'
import { coaches, coachPath, personalTrainers } from './data/coaches'
import { locations, primaryLocation } from './data/locations'
import { legacyRedirects } from './data/redirects'
import { seasonalPass } from './data/season'
import { site } from './data/site'
import About from './pages/About'
import Challenge from './pages/Challenge'
import Coaching from './pages/Coaching'
import CoachProfile from './pages/CoachProfile'
import Home from './pages/Home'
import LocationDetail from './pages/LocationDetail'
import Locations from './pages/Locations'
import PersonalTraining from './pages/PersonalTraining'
import Privacy from './pages/Privacy'
import Reviews from './pages/Reviews'
import Memberships from './pages/Memberships'
import ExternalRedirect from './pages/ExternalRedirect'
import Stub from './pages/Stub'
import TheGym from './pages/TheGym'
import { absoluteUrl } from './lib/url'
import {
  breadcrumbJsonLd,
  coachJsonLd,
  coachingJsonLd,
  healthClubJsonLd,
  membershipsJsonLd,
  organizationJsonLd,
  personalTrainingJsonLd,
  type PageMeta,
  websiteJsonLd,
} from './seo/head'

export interface AppRoute {
  path: string
  /** Label used in navigation */
  label?: string
  /** Shorter nav label for the desktop bar at laptop widths */
  shortLabel?: string
  meta: PageMeta
  element: ReactNode
}

const city = `${primaryLocation.address.city}, ${primaryLocation.address.region}`
const town = primaryLocation.address.city
const near = (primaryLocation.nearby ?? []).slice(0, 3)
const ptDescription = `One-on-one personal training in ${city} with Team Stoik coaches, for lifestyle clients and competitors.${
  near.length ? ` Near ${near.slice(0, -1).join(', ')} and ${near.at(-1)}.` : ''
} Book a free consultation.`
const crumb = (name: string, path: string) => breadcrumbJsonLd([[name, path]])

export const routes: AppRoute[] = [
  {
    path: '/',
    meta: {
      path: '/',
      description: site.description,
      image: 'og/home.jpg',
      imageAlt: `The training floor at ${site.name} in ${city}`,
      jsonLd: [websiteJsonLd(), organizationJsonLd(), ...locations.filter((l) => l.status === 'open').map(healthClubJsonLd)],
    },
    element: <Home />,
  },
  {
    path: '/memberships',
    label: 'Memberships',
    meta: {
      path: '/memberships',
      title: `Gym Memberships in ${city}`,
      description: `Gym memberships in ${city}, all full access with an infrared sauna and cold plunges. Day passes and 10-visit punch cards too. Join online or book a free tour.`,
      image: 'og/memberships.jpg',
      imageAlt: `Members training at ${site.name}`,
      jsonLd: [
        crumb('Memberships', '/memberships'),
        membershipsJsonLd(primaryLocation, [...primaryLocation.plans, ...primaryLocation.passes.map(seasonalPass)]),
      ],
    },
    element: <Memberships />,
  },
  {
    path: '/coaching',
    label: 'Coaching',
    meta: {
      path: '/coaching',
      title: `Online Coaching & Contest Prep in ${town}`,
      description: `Team Stoik coaching in ${city}: online lifestyle and contest prep coaching, personal training, Fit Club and Bodybuilding Club. Book a free consultation.`,
      image: 'og/coaching.jpg',
      imageAlt: `Team Stoik coaches and members at ${site.name}`,
      jsonLd: [
        crumb('Coaching', '/coaching'),
        ...coachingJsonLd(
          primaryLocation,
          [
            { name: personalTraining.name, description: personalTraining.summary },
            ...coachingTiers.map((t) => ({ name: t.name, description: t.summary })),
            ...clubs.map((c) => ({ name: c.name, description: c.summary })),
          ],
          coaches,
          teamLead,
        ),
      ],
    },
    element: <Coaching />,
  },
  {
    // Landing page for "personal trainer Roseville"; the full coaching menu stays on /coaching
    path: '/personal-training',
    label: 'Personal Training',
    meta: {
      path: '/personal-training',
      title: `Personal Trainers in ${city}`,
      description: ptDescription,
      image: 'og/personal-training.jpg',
      imageAlt: `A Team Stoik personal trainer coaching a member at ${site.name}`,
      jsonLd: [
        breadcrumbJsonLd([
          ['Coaching', '/coaching'],
          ['Personal training', '/personal-training'],
        ]),
        personalTrainingJsonLd(primaryLocation, ptDescription),
      ],
    },
    element: <PersonalTraining />,
  },
  // Coach pages: every coach with a bio (src/data/coaches.ts → profile)
  ...coaches
    .filter((c) => c.profile)
    .map<AppRoute>((c) => {
      const path = coachPath(c)!
      const trainer = personalTrainers.includes(c)
      return {
        path,
        meta: {
          path,
          title: `${c.name}, ${trainer ? 'Personal Trainer' : 'Coach'} in ${city}`,
          description: c.profile!.summary,
          image: `og/coach-${c.slug}.jpg`,
          imageAlt: c.photo.alt,
          jsonLd: [
            breadcrumbJsonLd([
              trainer ? ['Personal training', '/personal-training'] : ['Coaching', '/coaching'],
              [c.name, path],
            ]),
            coachJsonLd(primaryLocation, {
              name: c.name,
              slug: c.slug,
              headline: c.profile!.headline,
              specialties: c.specialties,
              image: c.photo.src && `${c.photo.src}-1200.webp`,
            }),
          ],
        },
        element: <CoachProfile coach={c} />,
      }
    }),
  {
    path: '/the-gym',
    label: 'The Gym',
    meta: {
      path: '/the-gym',
      title: `Gym with Infrared Sauna & Cold Plunge in ${town}`,
      image: 'og/the-gym.jpg',
      imageAlt: `Skelcore equipment at ${site.name}`,
      jsonLd: [crumb('The Gym', '/the-gym')],
      description: `60+ pieces of Skelcore equipment, a recovery room with infrared sauna and two cold plunges, a private posing room and a pro shop. Inside ${site.name} ${primaryLocation.name}.`,
    },
    element: <TheGym />,
  },
  {
    path: '/reviews',
    label: 'Reviews',
    meta: {
      path: '/reviews',
      title: `Member Reviews & Coaching Results`,
      description: `What members say about ${site.name} in ${city}: Google reviews and coaching client stories.`,
      image: 'og/reviews.jpg',
      imageAlt: `Members training at ${site.name}`,
      jsonLd: [crumb('Reviews', '/reviews')],
    },
    element: <Reviews />,
  },
  {
    // Not a page: /shop forwards to the Shopify store (kept so old links and bios still work)
    path: '/shop',
    meta: {
      path: '/shop',
      title: 'Shop',
      description: `Stoik apparel on ${site.shopUrl.replace(/^https?:\/\/|\/$/g, '')}.`,
      noindex: true,
      redirect: site.shopUrl,
    },
    element: <ExternalRedirect to={site.shopUrl} label="the Stoik shop" />,
  },
  {
    path: '/about',
    label: 'About',
    meta: {
      path: '/about',
      title: `About Our ${town} Gym`,
      image: 'og/about.jpg',
      imageAlt: `The ${site.name} mural`,
      jsonLd: [crumb('About', '/about')],
      description: `${site.name} opened in Roseville, CA in July 2025. Our story, our mission and the team behind it. ${site.tagline}`,
    },
    element: <About />,
  },
  {
    path: '/locations',
    label: 'Locations',
    meta: {
      path: '/locations',
      title: 'Gym Locations',
      description: `${site.name} locations. Now open in ${city}. More coming soon.`,
      image: 'og/locations.jpg',
      imageAlt: `Inside ${site.name}`,
      jsonLd: [crumb('Locations', '/locations')],
    },
    element: <Locations />,
  },
  ...locations.map<AppRoute>((l) => ({
    path: `/locations/${l.slug}`,
    meta: {
      path: `/locations/${l.slug}`,
      title: `Gym in ${l.name}, ${l.address.region}: Hours & Directions`,
      description: `${site.name} ${l.name}: ${l.address.street}, ${l.address.city}. Hours, directions and memberships.`,
      image: 'og/locations.jpg',
      imageAlt: `Inside ${site.name} ${l.name}`,
      jsonLd: [
        breadcrumbJsonLd([
          ['Locations', '/locations'],
          [l.name, `/locations/${l.slug}`],
        ]),
        ...(l.status === 'open' ? [healthClubJsonLd(l)] : []),
      ],
    },
    element: <LocationDetail location={l} />,
  })),
  {
    path: '/contact',
    label: 'Contact',
    meta: {
      path: '/contact',
      title: 'Book a Free Tour',
      description: `Book a free tour of ${site.name} in ${city}, or get in touch with our team.`,
      image: 'og/contact.jpg',
      imageAlt: `Coaches and members at ${site.name}`,
      jsonLd: [crumb('Book a Free Tour', '/contact')],
    },
    element: <Stub eyebrow="Contact" title="Book a free tour." />,
  },
  {
    path: '/challenge',
    label: 'Transformation Challenge',
    shortLabel: 'Challenge',
    meta: {
      path: '/challenge',
      title: `42-Day Transformation Challenge Waitlist`,
      description: `Join the waitlist for the 42-Day ${site.shortName} Transformation Challenge: training, nutrition, coaching and accountability with Team Stoik. Registration opens ${challenge.registrationOpens.label}; the challenge begins ${challenge.starts.label}.`,
      image: 'og/challenge.jpg',
      imageAlt: `Team Stoik coaches and members at ${site.name}`,
      jsonLd: [crumb('Transformation Challenge', '/challenge')],
    },
    element: <Challenge />,
  },
  {
    path: '/privacy',
    label: 'Privacy',
    meta: {
      path: '/privacy',
      title: 'Privacy Policy',
      description: `How the ${site.name} website collects and uses information, and the choices you have.`,
    },
    element: <Privacy />,
  },
]

// Old Wix addresses (src/data/redirects.ts): each forwards to its closest page here
const labelFor = (to: string) => routes.find((r) => r.path === to)?.label ?? 'the page'
routes.push(
  ...legacyRedirects.map<AppRoute>(({ from, to }) => {
    const internal = to.startsWith('/')
    return {
      path: from,
      meta: {
        path: from,
        title: internal ? labelFor(to) : 'Shop',
        description: site.description,
        // No noindex: an instant meta refresh is read as a permanent redirect, passing the old page's ranking on
        redirect: internal ? absoluteUrl(to) : to,
      },
      element: <ExternalRedirect to={to} label={internal ? labelFor(to) : 'the Stoik shop'} />,
    }
  }),
)

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Page not found',
  description: site.description,
  noindex: true,
}

export interface NavItem {
  to: string
  label: string
  /** Shorter label for the desktop bar when space is tight (laptop widths); the menu always shows `label` */
  shortLabel?: string
  /** Off-site link (opens the URL directly instead of routing) */
  external?: boolean
}

/** Primary navigation, in order */
export const navRoutes: NavItem[] = [
  ...['/memberships', '/coaching', '/challenge', '/the-gym', '/reviews', '/about', '/locations']
    .map((p) => routes.find((r) => r.path === p)!)
    .map((r) => ({ to: r.path, label: r.label!, shortLabel: r.shortLabel })),
  { to: site.shopUrl, label: 'Shop', external: true },
]

export function findRoute(pathname: string): AppRoute | undefined {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return routes.find((r) => r.path === clean)
}
