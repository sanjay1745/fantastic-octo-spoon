import { media } from './media'
import { site } from './site'

/**
 * 42-Day Stoik Transformation Challenge: waitlist page (/challenge).
 * Program details come from stoikchallenge.com. No price or dates here: the next round isn't set yet,
 * and the waitlist is how people hear first. Sign-ups post to GoHighLevel (see `waitlistWebhookUrl`).
 */
export const challenge = {
  name: '42-Day Stoik Transformation Challenge',
  shortName: 'Transformation Challenge',
  /** Full program site (registration and checkout) */
  url: 'https://stoikchallenge.com/',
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
  image: media.fitClub,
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
