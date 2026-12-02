/**
 * Seasonal theme. One switch: set `activeSeason` and push.
 *   'black-friday' → Black Friday promo strip, hero and plan badge
 *   'holiday'      → holiday sale: the same membership promo and punch card price
 *   null           → the everyday site (no seasonal styling at all)
 *
 * The site is static, so the season changes when this file changes and the site redeploys,
 * not on a timer. Offers here must match real pricing in memberships.ts / locations.ts.
 */
import { primaryLocation } from './locations'
import { media, type VideoSlot } from './media'
import { enrollmentFee, type Plan } from './memberships'
import { site } from './site'

export type SeasonId = 'black-friday' | 'holiday'

/** The holiday sale runs through December 31, 2026: set this to null and redeploy on January 1. */
export const activeSeason: SeasonId | null = 'holiday'

export interface SeasonCta {
  href: string
  label: string
}

export interface Season {
  id: SeasonId
  /** Slim strip above the nav */
  strip: { text: string; /** Phone-width version (one line at 390px) */ short: string; cta: SeasonCta }
  /** Home hero copy (replaces the everyday hero text) */
  hero: { eyebrow: string; title: string; lead: string; primary: SeasonCta; secondary: SeasonCta }
  /** Badge on the featured plan card, in place of "Best value" */
  planBadge?: string
  /** Show the gift section on the home page */
  gifts: boolean
  /** Membership offer, shown on the plan cards (join plans only) */
  promo?: {
    /** Enrollment fee during the promo (USD), shown against the normal `enrollmentFee` */
    enrollment: number
    /** Discounted first month on one plan */
    firstMonth?: { planId: string; price: number }
  }
  /** Promo prices on passes, keyed by pass id (e.g. the punch card). The normal price shows struck through. */
  passPrices?: Record<string, number>
  /** Memberships page header during the promo: offer on the left, vertical video on the right (see PromoHero) */
  membershipsHero?: {
    eyebrow: string
    /** The last word is set in silver */
    title: string
    lead: string
    fine?: string
    video: VideoSlot
  }
  /** Promo popup, shown once per visitor per season (see PromoPopup) */
  popup?: {
    eyebrow: string
    title: string
    /** Offer lines: a bold lead and the detail */
    offers: { lead: string; detail: string }[]
    fine?: string
    primary: SeasonCta
    secondary: SeasonCta
  }
}

const fullAccess = primaryLocation.plans.find((p) => p.featured)!
const punchCard = primaryLocation.passes.find((p) => p.id === 'punch-card')!
/** Membership offer (Black Friday and the holiday sale): $0 enrollment on every plan, $50 for the first month of Full Access. */
const offer = { enrollment: 0, firstMonth: 50 }
const membershipPromo = { enrollment: offer.enrollment, firstMonth: { planId: fullAccess.id, price: offer.firstMonth } }
const membershipOffers = [
  { lead: `$${offer.enrollment} enrollment`, detail: `On every membership. Normally $${enrollmentFee}.` },
  { lead: `$${offer.firstMonth} first month`, detail: `On Full Access, then $${fullAccess.price}/mo. Recovery room included.` },
]
const offerLead = `$${offer.enrollment} enrollment on every membership (normally $${enrollmentFee}). Start Full Access for $${offer.firstMonth} your first month, then $${fullAccess.price}/mo.`
/** Punch card sale price. Started Black Friday; kept for the holidays with no set end date. */
const punchCardSale = 79
const punchCardOffer = { lead: `$${punchCardSale} punch card`, detail: `${punchCard.visits} visits that never expire. Normally $${punchCard.price}.` }
const holidayEnds = 'December 31'

const seasons: Record<SeasonId, Season> = {
  'black-friday': {
    id: 'black-friday',
    strip: {
      text: `Black Friday: $${offer.enrollment} enrollment on every membership, and $${offer.firstMonth} for your first month of Full Access.`,
      short: `Black Friday: $${offer.enrollment} enrollment + $${offer.firstMonth} first month`,
      cta: { href: primaryLocation.joinUrl, label: 'Join Now' },
    },
    hero: {
      eyebrow: 'Black Friday',
      title: 'Black Friday.',
      lead: offerLead,
      primary: { href: primaryLocation.joinUrl, label: 'Join Now' },
      secondary: { href: '/memberships', label: 'View memberships' },
    },
    planBadge: 'Black Friday',
    promo: membershipPromo,
    passPrices: { [punchCard.id]: punchCardSale },
    popup: {
      eyebrow: 'Black Friday',
      title: 'Start for less.',
      offers: [...membershipOffers, punchCardOffer],
      fine: `${fullAccess.name} is a ${fullAccess.term.toLowerCase()}.`,
      primary: { href: primaryLocation.joinUrl, label: 'Join Now' },
      secondary: { href: '/memberships', label: 'Compare memberships' },
    },
    gifts: true,
  },
  holiday: {
    id: 'holiday',
    strip: {
      text: `Holiday sale: $${offer.enrollment} enrollment, and $${offer.firstMonth} for your first month of Full Access. Ends ${holidayEnds}.`,
      short: `Holiday sale: $${offer.enrollment} enrollment + $${offer.firstMonth} first month`,
      cta: { href: primaryLocation.joinUrl, label: 'Join Now' },
    },
    hero: {
      eyebrow: 'Membership offer',
      title: 'Holiday sale.',
      lead: `${offerLead} Ends ${holidayEnds}.`,
      primary: { href: primaryLocation.joinUrl, label: 'Join Now' },
      secondary: { href: '/memberships', label: 'View memberships' },
    },
    planBadge: 'Holiday sale',
    promo: membershipPromo,
    membershipsHero: {
      eyebrow: `Holiday sale · Ends ${holidayEnds}`,
      title: `$${offer.enrollment} enrollment.`,
      lead: `On every membership, normally $${enrollmentFee}. Start Full Access for $${offer.firstMonth} your first month, then $${fullAccess.price}/mo.`,
      fine: `${fullAccess.name} is a ${fullAccess.term.toLowerCase()}. Every membership includes the recovery room.`,
      video: media.promoVideo,
    },
    passPrices: { [punchCard.id]: punchCardSale },
    popup: {
      eyebrow: 'Holiday sale',
      title: 'Start for less.',
      offers: [...membershipOffers, punchCardOffer],
      fine: `Membership offers end ${holidayEnds}. ${fullAccess.name} is a ${fullAccess.term.toLowerCase()}.`,
      primary: { href: primaryLocation.joinUrl, label: 'Join Now' },
      secondary: { href: '/memberships', label: 'Compare memberships' },
    },
    gifts: true,
  },
}

export const season: Season | null = activeSeason ? seasons[activeSeason] : null

/** A pass with the active season's promo price applied; its normal price becomes the struck-through `wasPrice`. */
export function seasonalPass(plan: Plan): Plan {
  const price = plan.purchase === 'join' ? undefined : season?.passPrices?.[plan.id]
  return price === undefined ? plan : { ...plan, price, wasPrice: plan.price }
}

const giftCard = seasonalPass(punchCard)

/** Gift ideas, all real products. */
export const gifts = {
  title: 'Gifts that get used.',
  lead: 'For the person who never misses a session, or the one you want to bring along.',
  punchCard: {
    name: punchCard.name,
    price: giftCard.price,
    wasPrice: giftCard.wasPrice,
    summary: `${punchCard.visits} visits to the gym. Never expires. Buy online or at the front desk.`,
    href: punchCard.buyUrl,
  },
  apparel: {
    name: 'Stoik apparel',
    summary: 'Tanks, tees and hats from the Stoik Athletix store.',
    href: site.shopUrl,
  },
  note: `Holiday hours may vary. Call ${primaryLocation.phone} before you visit.`,
}
