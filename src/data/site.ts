/** Brand-wide info that is not tied to a single location. */
export interface Social {
  id: 'instagram' | 'tiktok'
  label: string
  handle: string
  url: string
}

export const site = {
  name: 'Stoik Gym',
  shortName: 'Stoik',
  tagline: 'Be Stoik.',
  description:
    'Stoik Gym is a premium boutique gym in Roseville, CA. Premium coaching, a disciplined culture and a community that shows up. Book a free tour.',
  email: 'support@stoikgym.com',
  shopUrl: 'https://stoikathletix.com/',
  /**
   * Free tour booking link (ClubLifePro booking widget). Every "Book a free tour" CTA uses it.
   * Set to null to fall back to the on-site /contact page.
   */
  tourUrl: 'https://link.clublifepro.com/widget/booking/oY43OaIkWwVuXrB1QIhk' as string | null,
  /**
   * Free coaching consultation form (Typeform). Every "Book a consultation" CTA uses it.
   * Set to null to fall back to the on-site /contact page.
   */
  consultUrl: 'https://form.typeform.com/to/jOGf44cI' as string | null,
  /**
   * Google Maps Platform browser key, used only to load live Google reviews (Places API).
   * This key ships to the browser by design. In Google Cloud, restrict it to:
   *   - Application restriction: websites → the site's domains (and localhost for dev)
   *   - API restriction: Maps JavaScript API + Places API (New)
   * Set to null to hide the reviews section.
   */
  googleMapsApiKey: 'AIzaSyA5g17Jlh-DPDNXt314qf5E6It3O5f03kM' as string | null,
  /**
   * Google Analytics 4 measurement ID ("G-XXXXXXXXXX", from Admin → Data streams → web stream).
   * Not the numeric property ID (414344865). Set to null to turn analytics off. See src/lib/analytics.ts.
   */
  gaMeasurementId: 'G-4PQMC92F2S' as string | null,
  /**
   * Google Ads tag (shares Google's script with GA4). `leadConversion` is the "Website lead" conversion's
   * send_to value. It fires on clicks that lead to a tour booking, a membership sign-up or a coaching
   * consultation (see LEAD_EVENTS in src/lib/analytics.ts). Set to null to turn Google Ads off.
   */
  googleAds: { id: 'AW-18204606080', leadConversion: 'AW-18204606080/v-0aCJWlqsMdEID90OhD' } as {
    id: string
    leadConversion: string
  } | null,
  founder: {
    name: 'Jeremy Buendia',
    title: "4x Men's Physique Olympia Champion",
  },
  socials: [
    { id: 'instagram', label: 'Instagram', handle: '@stoik.gyms', url: 'https://www.instagram.com/stoik.gyms/' },
    { id: 'tiktok', label: 'TikTok', handle: '@stoik.gyms', url: 'https://www.tiktok.com/@stoik.gyms' },
  ] satisfies Social[],
}
