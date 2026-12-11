import type { ImageSlot, VideoSlot } from './media'
import { site } from './site'

export interface ChallengeLevel {
  id: string
  name: string
  /** One line under the name in the comparison table */
  headline: string
  badge?: string
}

/** A row in the level comparison: included in `from` and every level above it */
export interface ChallengeFeature {
  label: string
  from: string
}

const photo = (slot: string, alt: string, focus?: string): ImageSlot => ({
  kind: 'image',
  src: `media/${slot}`,
  alt,
  label: alt,
  aspect: '4 / 5',
  focus,
})

/**
 * 42-Day Stoik Transformation Challenge: waitlist page (/challenge).
 * Program details come from stoikchallenge.com. No prices here (they're on stoikchallenge.com at registration);
 * the waitlist is how people hear first when registration opens. Sign-ups post to GoHighLevel (see `waitlistWebhookUrl`).
 */
export const challenge = {
  name: '42-Day Stoik Transformation Challenge',
  shortName: 'Transformation Challenge',
  /** Full program site (registration and checkout) */
  url: 'https://stoikchallenge.com/',
  /** Next round's registration opening (Pacific time). Drives the announcement in the strip above the nav (strip.ts). */
  registrationOpens: { at: '2026-12-13T12:00:00-08:00', label: 'December 13 at 12 PM PST', short: 'Dec 13, 12 PM PST' },
  /** First day of the next round */
  starts: { at: '2027-01-11', label: 'January 11' },
  /**
   * GoHighLevel inbound webhook (Automation → Workflows → trigger "Inbound Webhook").
   * The workflow creates/updates the contact, tags it and sends the confirmations.
   * Workflow "Challenge waitlist" in the Stoik Gym sub-account. While null, the form shows an error instead of submitting.
   */
  waitlistWebhookUrl: 'https://services.leadconnectorhq.com/hooks/5z0ify1F4eFFD2I2UOeB/webhook-trigger/36021990-7081-40c8-bc1c-0eeecf48d5e9' as string | null,
  lead: '42 days of personalized training, nutrition, coaching and accountability, built to help you lose body fat, gain muscle and build the consistency to make it last.',
  pillars: ['Train', 'Fuel', 'Recover', 'Connect', 'Grow'],
  includes: [
    { title: 'Weekly live coaching', body: 'Six live virtual group trainings with Team Stoik coaches, one every week.' },
    { title: 'Your nutrition plan', body: 'A personalized transformation nutrition plan built around your goal.' },
    { title: 'Six-week training plans', body: 'Three different six-week workout programs to choose from.' },
    { title: 'Resources', body: 'Recipe guides, meal prep tips, grocery planners and fast food cheat sheets.' },
    { title: 'A private community', body: 'A coaching community just for challenge members, for the full 42 days.' },
  ],
  /**
   * Levels, highest first (the comparison table reads left to right, most to least).
   * Each includes everything in the levels below it. From stoikchallenge.com, plus the one-on-one level with Jeremy.
   * No prices on this site: pricing is on stoikchallenge.com at registration.
   */
  levels: [
    { id: 'jeremy', name: 'One-on-One with Jeremy', headline: `Coached by ${site.founder.name}` },
    { id: 'elite', name: 'Elite', headline: 'Video form checks' },
    { id: 'ascend', name: 'Ascend', headline: 'Weekly 1:1 coach check-ins', badge: 'Most popular' },
    { id: 'discipline', name: 'Discipline', headline: 'Personalized training + mobility' },
    { id: 'foundation', name: 'Foundation', headline: 'Custom nutrition guide and access to our private community' },
  ] as ChallengeLevel[],
  /** Comparison rows, from what every level gets to what only the top level gets */
  features: [
    { label: 'Weekly live group trainings', from: 'foundation' },
    { label: 'Custom nutrition guide', from: 'foundation' },
    { label: 'Private coaching community', from: 'foundation' },
    { label: 'Recipes, meal prep and grocery guides', from: 'foundation' },
    { label: 'Personalized training + mobility plan', from: 'discipline' },
    { label: 'Expert trainer videos', from: 'discipline' },
    { label: 'Weekly 1:1 coach check-ins', from: 'ascend' },
    { label: 'Video form checks', from: 'elite' },
    { label: `Weekly one-on-one call with ${site.founder.name.split(' ')[0]}`, from: 'jeremy' },
    { label: `Direct access to DM ${site.founder.name.split(' ')[0]} in Mighty`, from: 'jeremy' },
  ] as ChallengeFeature[],
  /** Launch offer for Discipline and above. Shown under the form heading, with the footnote at the bottom of the page. */
  membershipOffer: {
    /** Lowest level that qualifies; every level above it does too */
    from: 'discipline',
    /** Tag on each qualifying level in the comparison */
    tag: 'First 50: free 6-week gym access*',
    callout: `The first 50 members at the Discipline level and above get free 6-week access to ${site.name}.*`,
    footnote: `*The free 6-week membership is only available to new members.`,
  },
  /** Hero background: members and coaches on the Stoik Gym floor */
  image: photo('challenge-group', 'Challenge members and Team Stoik coaches together on the Stoik Gym logo floor', '50% 62%'),
  /** Official challenge logo artwork (generated by npm run brand from /logos) */
  logo: { src: 'brand/challenge-logo.webp', width: 800, height: 342 },
  /** The challenge film: captions are burned in; plays with sound on tap */
  film: {
    kind: 'video',
    src: 'media/challenge-film-720.mp4',
    poster: 'media/challenge-video',
    label: 'Transformation Challenge film',
    alt: 'Jeremy Buendia and Team Stoik coaches explain the 42-Day Transformation Challenge: training, nutrition, coaching and accountability',
  } satisfies VideoSlot,
  duration: '2:45',
  /** Coaching photos from the gym floor */
  gallery: [
    photo('challenge-hands-on', 'A Team Stoik coach guides a member through a dumbbell row on a bench', '45% 50%'),
    photo('challenge-talk', 'A coach talks a member through her goals on the gym floor', '50% 55%'),
    photo('challenge-cue', 'A coach cues a member on a squat machine', '45% 45%'),
    photo('challenge-stretch', 'Coaches stretch members on the floor after a session', '50% 60%'),
    photo('challenge-pulldown', 'Two coaches watch a member on a cable pulldown', '50% 45%'),
    photo('challenge-pushups', 'Members do push-ups as the group cheers them on', '50% 60%'),
  ],
}

/** Consent wording. The form shows these exact strings and sends them with each sign-up as the consent record. */
export const consent = {
  /** Shown above the submit button; joining the waitlist means agreeing to emails about it */
  email: `By joining, you agree to receive emails from ${site.name} about the ${challenge.shortName} and related offers. Unsubscribe anytime.`,
  /** Optional, unchecked by default (TCPA / CTIA). Not a condition of purchase. */
  sms: `Yes, text me. I agree to receive recurring automated marketing and informational text messages from ${site.name} about the ${challenge.shortName} and related offers at the number above. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.`,
  /** California notice at collection (CCPA) */
  notice: `We collect your name, phone number and email to run the waitlist and contact you about the challenge. We do not sell your information or share your mobile number for others' marketing.`,
  privacyHref: '/privacy#privacy-sms',
}
