import { challenge } from './challenge'
import { season, type SeasonCta } from './season'

/**
 * Messages in the slim strip above the nav. With more than one, they take turns.
 * Announcements come first; the active season's offer (season.ts) follows.
 * The site is static: a message with `until` is hidden in the browser once that time passes,
 * but remove it here on the next deploy.
 */
export interface StripMessage {
  id: string
  text: string
  /** Phone-width version (one line at 390px) */
  short: string
  cta: SeasonCta
  /** ISO time after which the message stops showing */
  until?: string
}

const announcements: StripMessage[] = [
  {
    id: 'challenge-registration',
    text: `Registration for the next ${challenge.name} opens ${challenge.registrationOpens.label}. Waitlist members get in a few hours early.`,
    short: 'Challenge waitlist: register a few hours early',
    cta: { href: '/challenge', label: 'Join the waitlist' },
    until: challenge.registrationOpens.at,
  },
]

const isLive = (m: StripMessage, now: number) => !m.until || now < Date.parse(m.until)

/** Messages still live at build time */
export const stripMessages: StripMessage[] = [
  ...announcements,
  ...(season ? [{ id: `season-${season.id}`, ...season.strip }] : []),
].filter((m) => isLive(m, Date.now()))

export { isLive }
