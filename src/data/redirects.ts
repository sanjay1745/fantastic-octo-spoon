import { site } from './site'

/**
 * Pages from the old Wix site (found in the Internet Archive), forwarded to their closest page here so
 * old Google results, bookmarks and links keep working and pass their ranking on.
 * Each becomes a pre-rendered page with a meta refresh, canonical = the destination and noindex
 * (GitHub Pages can't send real 301s). Add any others that show up as 404s in Google Search Console.
 */
export interface LegacyRedirect {
  from: string
  /** A path on this site, or a full URL */
  to: string
}

const toShop = (from: string): LegacyRedirect => ({ from, to: site.shopUrl })

export const legacyRedirects: LegacyRedirect[] = [
  { from: '/about-4', to: '/about' },
  { from: '/facility', to: '/the-gym' },
  { from: '/recovery-room', to: '/the-gym' },
  { from: '/copy-of-gym-floor', to: '/the-gym' },
  { from: '/copy-of-lounge-area', to: '/the-gym' },
  { from: '/copy-of-recovery-room', to: '/the-gym' },
  { from: '/classes', to: '/coaching' },
  { from: '/challenges', to: '/coaching' },
  { from: '/on-demand', to: '/coaching' },
  { from: '/challenge-page/0275223d-d186-3551-9c90-32e707f652bc', to: '/coaching' },
  { from: '/challenge-page/8338cfa1-6c99-3249-9245-6ed3191c9d39', to: '/coaching' },
  { from: '/challenge-page/9b800628-c8d7-3746-8aa5-47dc62b29d8b', to: '/coaching' },
  // The old Wix store: apparel now lives on Shopify
  ...[
    '/category/all-products',
    '/product-page/2-pack-dogtags-in-black-gold-and-silver',
    '/product-page/copy-of-stoik-gym-oversize-tee-black',
    '/product-page/dogtag-black',
    '/product-page/earned-not-given-team-buendia-t-shirt',
    '/product-page/jeremy-buendia-olympia-jersey',
    '/product-page/jeremy-buendia-olympia-jersey-2pack',
    '/product-page/large-dogtags-in-black-gold-and-silver',
    '/product-page/stoik-gym-baseball-jersey-black',
    '/product-page/stoik-gym-black-bandana',
    '/product-page/stoik-gym-black-hat-dark-embroidery',
    '/product-page/stoik-gym-dad-cap',
    '/product-page/stoik-gym-k-frame-hat',
    '/product-page/stoik-gym-original-hat',
    '/product-page/stoik-gym-oversize-tee-black',
    '/product-page/stoik-gym-white-bandana',
    '/product-page/stoik-gym-white-hat',
    '/product-page/stoik-x-bxactiv-cropped-snapback-hats',
    '/product-page/stoik-x-bxactiv-oversize-graphic-tee',
  ].map(toShop),
]
