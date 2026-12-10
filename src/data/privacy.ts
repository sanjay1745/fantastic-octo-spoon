import { challenge } from './challenge'
import { primaryLocation } from './locations'
import { site } from './site'

/**
 * Privacy policy content. Keep it true to what the site actually does:
 * update it whenever tracking or third-party services change (e.g. adding the Meta Pixel).
 * TODO(owner): have this reviewed by legal counsel, and confirm the legal business name.
 */
export interface PolicySection {
  id: string
  title: string
  /** Paragraphs, shown in order */
  body?: string[]
  /** Bullet list shown after the paragraphs */
  list?: { label?: string; text: string }[]
  /** Paragraphs shown after the list */
  after?: string[]
}

export const privacy = {
  /** Shown on the page as "Effective <date>" */
  effective: 'December 10, 2026',
  intro: `This policy explains what information the ${site.name} website collects, how we use it, and the choices you have. It covers this website only. Memberships, bookings, payments and store orders are handled by the outside services listed below, which have their own privacy policies.`,
  sections: [
    {
      id: 'collect',
      title: 'Information we collect',
      list: [
        {
          label: 'Information you send us.',
          text: 'If you email or call us, we receive what you choose to share, such as your name, email address, phone number and message.',
        },
        {
          label: 'Waitlist sign-ups.',
          text: `If you join a waitlist on this site (such as the ${challenge.name}), we collect your name, email address and mobile phone number, whether you agreed to receive text messages, the wording you agreed to, and the time and page of your sign-up.`,
        },
        {
          label: 'Usage information.',
          text: 'We use Google Analytics to see how the site is used: which pages are viewed, which buttons and links are clicked, the general area you are visiting from (city level), your device and browser type, and the site or ad that brought you here. Google Analytics uses cookies to do this. We do not use it to identify you personally.',
        },
        {
          label: 'Advertising measurement.',
          text: 'We advertise on Google. The Google Ads tag on this site uses cookies to tell us when someone who clicked one of our ads goes on to book a tour, start a membership sign-up or request a coaching consultation, so we can see which ads work. Google may also use it to show our ads to people who have visited this site.',
        },
        {
          label: 'Hosting logs.',
          text: 'Our hosting provider (GitHub) may log technical details such as IP addresses to keep the service secure.',
        },
      ],
      after: ['We do not collect payment information on this website.'],
    },
    {
      id: 'use',
      title: 'How we use information',
      list: [
        { text: 'To understand how the site is used and improve it.' },
        { text: 'To measure how well our advertising works.' },
        { text: 'To respond when you contact us.' },
        { text: 'To run waitlists you join: emailing you, and texting you if you agreed to texts, about that program and related offers.' },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and analytics',
      body: [
        'Google Analytics and Google Ads set cookies in your browser so they can tell visits apart and connect an ad click to what happens next. You can block or delete cookies in your browser settings, install Google’s Analytics Opt-out Browser Add-on, or manage ad personalization in your Google account’s My Ad Center.',
        'If your browser sends a Global Privacy Control signal, we do not load Google Analytics or Google Ads for your visit.',
      ],
    },
    {
      id: 'third-parties',
      title: 'Services run by others',
      body: ['Some parts of the site are provided by other companies. When you use them, they receive information directly from you or your browser, and their own privacy policies apply.'],
      list: [
        { label: 'Tour bookings:', text: 'ClubLifePro.' },
        { label: 'Coaching consultation form:', text: 'Typeform.' },
        { label: 'Waitlists, email and text messages:', text: 'HighLevel (LeadConnector), which stores waitlist sign-ups and sends our emails and texts on our behalf.' },
        { label: 'Membership sign-up and payments:', text: 'Peak Payment.' },
        { label: 'Apparel store:', text: 'Shopify, at stoikathletix.com.' },
        { label: 'Map and reviews:', text: 'Google Maps. The embedded map and Google reviews load from Google, which receives your IP address.' },
        { label: 'Social media:', text: 'Links to Instagram and TikTok open those services.' },
      ],
    },
    {
      id: 'sms',
      title: 'Text messages and email',
      body: [
        `If you check the box to receive texts, ${site.name} will send recurring automated marketing and informational text messages about the program you signed up for and related offers to the mobile number you gave us. Consent to texts is not a condition of any purchase.`,
      ],
      list: [
        { label: 'Frequency:', text: 'message frequency varies.' },
        { label: 'Cost:', text: 'message and data rates may apply.' },
        { label: 'Opt out:', text: 'reply STOP to any text to stop receiving them. You will get one message confirming you have opted out.' },
        { label: 'Help:', text: `reply HELP, email ${site.email} or call ${primaryLocation.phone}.` },
        { label: 'Carriers:', text: 'mobile carriers are not liable for delayed or undelivered messages.' },
        { label: 'Email:', text: 'every marketing email includes an unsubscribe link.' },
      ],
      after: [
        'We do not sell or rent your mobile number. No mobile information will be shared with third parties or affiliates for their marketing or promotional purposes. Text messaging opt-in data and consent are not shared with any third parties, except the service provider that sends our messages for us.',
      ],
    },
    {
      id: 'sharing',
      title: 'How we share information',
      body: [
        'We do not sell your personal information. We share information only with the service providers described above, or when the law requires it.',
      ],
    },
    {
      id: 'rights',
      title: 'Your choices and California privacy rights',
      body: [
        'If you are a California resident, you can ask us what personal information we have about you, ask us to correct or delete it, and opt out of any sale or sharing of it. We will not treat you differently for making a request.',
        `To make a request, email ${site.email}.`,
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep information',
      body: [
        'We keep information only as long as we need it for the purposes above. Messages you send us are kept as long as needed to help you and maintain our records.',
        'Waitlist information is kept until you unsubscribe or ask us to delete it. A record of your text message consent or opt-out may be kept longer, as the law requires.',
      ],
    },
    {
      id: 'children',
      title: 'Children',
      body: [`${site.name} is an 18+ gym. This website is not directed to children under 13, and we do not knowingly collect personal information from them.`],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: ['If we change this policy, we will post the new version here and update the effective date above.'],
    },
  ] as PolicySection[],
  contact: {
    title: 'Contact us',
    lead: 'Questions about this policy or your information:',
    email: site.email,
    phone: primaryLocation.phone,
    address: `${primaryLocation.address.street}, ${primaryLocation.address.city}, ${primaryLocation.address.region} ${primaryLocation.address.postalCode}`,
  },
}
