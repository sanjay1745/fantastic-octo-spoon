import { type FormEvent, useId, useRef, useState } from 'react'
import { challenge, consent } from '../data/challenge'
import { primaryLocation, telHref } from '../data/locations'
import { track } from '../lib/analytics'
import SmartLink from './SmartLink'
import styles from './WaitlistForm.module.css'

type Status = 'idle' | 'sending' | 'done' | 'error'

/** "(916) 306-1697", "916.306.1697", "+1 916 306 1697" → "+19163061697"; null if it isn't a US number */
function toE164(raw: string): string | null {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`
  return null
}

/**
 * Challenge waitlist form. Posts to the GoHighLevel inbound webhook as a simple form post
 * (no-cors: the browser can't read GHL's reply, so a sent request counts as success).
 * Each sign-up carries its consent record: the exact wording shown, the choice, the time and the page.
 */
export default function WaitlistForm() {
  const id = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [smsOk, setSmsOk] = useState(false)
  const doneRef = useRef<HTMLDivElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const phone = toE164(String(data.get('phone') ?? ''))
    if (!phone) {
      setPhoneError('Enter a 10-digit US phone number.')
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus()
      return
    }
    setPhoneError(null)

    // Honeypot: real people never fill the hidden field
    if (String(data.get('company') ?? '')) {
      setStatus('done')
      return
    }

    const url = challenge.waitlistWebhookUrl
    if (!url) {
      if (import.meta.env.DEV) console.debug('[waitlist] no webhook URL set; would send', Object.fromEntries(data))
      setStatus('error')
      return
    }

    setStatus('sending')
    const body = new URLSearchParams({
      first_name: String(data.get('first_name') ?? '').trim(),
      last_name: String(data.get('last_name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone,
      sms_consent: smsOk ? 'yes' : 'no',
      sms_consent_text: smsOk ? consent.sms : '',
      email_consent_text: consent.email,
      consent_timestamp: new Date().toISOString(),
      source_url: window.location.href,
      program: challenge.name,
      tag: 'challenge-waitlist',
    })
    try {
      await fetch(url, { method: 'POST', mode: 'no-cors', body })
      track('waitlist_signup', { placement: 'challenge', sms_consent: smsOk ? 'yes' : 'no' })
      setStatus('done')
      requestAnimationFrame(() => doneRef.current?.focus())
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} className={styles.done} role="status">
        <p className={styles.doneTitle}>You're on the list.</p>
        <p className="muted">
          We'll {smsOk ? 'text and email' : 'email'} you as soon as registration opens for the next {challenge.shortName}.
        </p>
      </div>
    )
  }

  const f = (name: string) => `${id}-${name}`
  return (
    <form className={styles.form} onSubmit={onSubmit} aria-describedby={f('notice')}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={f('first')}>First name</label>
          <input id={f('first')} name="first_name" autoComplete="given-name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor={f('last')}>Last name</label>
          <input id={f('last')} name="last_name" autoComplete="family-name" required />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor={f('email')}>Email</label>
        <input id={f('email')} name="email" type="email" autoComplete="email" inputMode="email" required />
      </div>
      <div className={styles.field}>
        <label htmlFor={f('phone')}>Mobile phone</label>
        <input
          id={f('phone')}
          name="phone"
          type="tel"
          autoComplete="tel-national"
          inputMode="tel"
          required
          aria-invalid={phoneError ? true : undefined}
          aria-describedby={phoneError ? f('phone-error') : undefined}
          onChange={() => phoneError && setPhoneError(null)}
        />
        {phoneError && (
          <p id={f('phone-error')} className={styles.error}>
            {phoneError}
          </p>
        )}
      </div>

      {/* Hidden from people; bots fill it in */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={f('company')}>Company</label>
        <input id={f('company')} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {/* SMS consent: optional and unchecked by default */}
      <label className={styles.check} htmlFor={f('sms')}>
        <input id={f('sms')} type="checkbox" checked={smsOk} onChange={(e) => setSmsOk(e.target.checked)} />
        <span>{consent.sms}</span>
      </label>

      <p className={styles.fine}>{consent.email}</p>

      <button type="submit" className={styles.submit} disabled={status === 'sending'}>
        {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
      </button>

      {status === 'error' && (
        <p className={styles.error} role="alert">
          Something went wrong. Try again, or call us at <a href={telHref(primaryLocation.phone)}>{primaryLocation.phone}</a>.
        </p>
      )}

      <p id={f('notice')} className={styles.fine}>
        {consent.notice} <SmartLink href={consent.privacyHref}>Privacy policy and text message terms</SmartLink>.
      </p>
    </form>
  )
}
