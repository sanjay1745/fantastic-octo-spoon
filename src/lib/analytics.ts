/**
 * Google Analytics 4 and the Google Ads tag, plus named events for the actions that matter.
 *
 * - Off until `site.gaMeasurementId` / `site.googleAds` is set. In dev, events are logged to the console instead of sent.
 * - Google's script loads after the page has finished loading, so it never delays rendering.
 * - Page views: GA4's enhanced measurement records route changes (browser history events) itself.
 * - Clicks: one delegated listener classifies links by destination, so every CTA is covered without
 *   touching each component. Each event carries the link text, the page, and where on the page it sat.
 * - Visitors who send a Global Privacy Control signal are not tracked.
 *
 * Browser only: call `initAnalytics()` from an effect.
 */
import { challenge } from '../data/challenge'
import { locations } from '../data/locations'
import { site } from '../data/site'

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let started = false

const optedOut = () => (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true

/**
 * Events that count as a Google Ads "Website lead" conversion. For tours, joins, consultations and challenge
 * registration the sign-up happens off-site, so the click is the conversion.
 */
const LEAD_EVENTS = new Set(['tour_click', 'join_click', 'consult_click', 'challenge_register_click'])

/** Send a named event (no-op until analytics is configured). Lead clicks also report a Google Ads conversion. */
export function track(event: string, params: Params = {}) {
  const conversion = LEAD_EVENTS.has(event) ? site.googleAds?.leadConversion : undefined
  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, params, conversion ? `+ Google Ads conversion ${conversion}` : '')
    return
  }
  window.gtag?.('event', event, params)
  if (conversion) window.gtag?.('event', 'conversion', { send_to: conversion })
}

/** Which part of the page a link sits in: "promo_popup", "nav", "footer", "hero", or the id of the section's heading. */
function placement(el: Element): string {
  if (el.closest('dialog[data-promo-popup]')) return 'promo_popup'
  // The site nav is the only <header> outside <main> (section headings use <header> too)
  if (!el.closest('main') && el.closest('header')) return 'nav'
  if (el.closest('footer')) return 'footer'
  const section = el.closest('section')
  if (!section) return 'page'
  if (section.querySelector('h1')) return 'hero'
  return section.getAttribute('aria-labelledby') || section.id || 'page'
}

const same = (a: string, b: string | null | undefined) => !!b && a.replace(/\/$/, '') === b.replace(/\/$/, '')

/** Map a link destination to an event name, or null if it isn't one we track. */
function classify(href: string): string | null {
  if (same(href, site.tourUrl)) return 'tour_click'
  if (same(href, site.consultUrl)) return 'consult_click'
  if (locations.some((l) => same(href, l.joinUrl))) return 'join_click'
  if (same(href, challenge.url)) return 'challenge_register_click'
  if (locations.some((l) => l.passes.some((p) => same(href, p.buyUrl)))) return 'punch_card_click'
  if (href.startsWith(site.shopUrl)) return 'shop_click'
  if (href.startsWith('tel:')) return 'phone_click'
  if (href.startsWith('mailto:')) return 'email_click'
  if (/google\.[a-z.]+\/maps/.test(href)) return 'directions_click'
  if (site.socials.some((s) => same(href, s.url))) return 'social_click'
  return null
}

function onClick(e: MouseEvent) {
  const target = e.target as Element | null
  const link = target?.closest?.('a[href]')
  if (link) {
    const href = link.getAttribute('href') ?? ''
    const event = classify(href)
    if (event) {
      track(event, {
        link_text: (link.textContent ?? '').replace(/\s*\(opens in a new tab\)\s*/i, '').trim().slice(0, 80),
        link_url: href.startsWith('mailto:') || href.startsWith('tel:') ? href.split(/[:?]/)[0] : href,
        placement: placement(link),
        page_path: window.location.pathname,
      })
    }
    return
  }
  // "Read full story" on a testimonial
  const story = target?.closest?.('button[aria-haspopup="dialog"]')
  if (story) track('story_open', { placement: placement(story), page_path: window.location.pathname })
}

/** One Google script for every configured tag (GA4 and Google Ads). */
function loadGtag(ids: string[]) {
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag expects the raw `arguments` object on the data layer
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  for (const id of ids) window.gtag('config', id)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`
  document.head.appendChild(s)
}

/** Start analytics once per page load. Safe to call repeatedly. */
export function initAnalytics() {
  if (started) return
  started = true
  const ids = [site.gaMeasurementId, site.googleAds?.id].filter((x): x is string => !!x)
  if (import.meta.env.DEV) {
    // Dev: no network calls, just log events so they can be checked in the console
    document.addEventListener('click', onClick, { capture: true })
    return
  }
  if (!ids.length || optedOut()) return
  document.addEventListener('click', onClick, { capture: true })
  const start = () => loadGtag(ids)
  if (document.readyState === 'complete') setTimeout(start, 0)
  else window.addEventListener('load', () => setTimeout(start, 0), { once: true })
}
