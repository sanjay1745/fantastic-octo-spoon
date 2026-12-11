import { useEffect, useState } from 'react'
import type { SeasonId } from '../data/season'
import { isLive, type StripMessage } from '../data/strip'
import SmartLink from './SmartLink'
import styles from './SeasonStrip.module.css'

/** How long each message stays up when there are several */
const ROTATE_MS = 6000

/**
 * Slim promo line above the nav pill; each message is one link. Collapses once the page scrolls.
 * Several messages take turns (paused while hovered or focused; no fade with reduced motion).
 * Messages share one grid cell, so the strip keeps the height of the tallest.
 */
export default function SeasonStrip({ messages: all, season }: { messages: StripMessage[]; season?: SeasonId }) {
  const [now, setNow] = useState<number | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Pre-rendered pages can be older than the visit: once in the browser, drop messages whose time has passed
  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const t = window.setInterval(tick, 60_000)
    return () => window.clearInterval(t)
  }, [])
  const messages = now === null ? all : all.filter((m) => isLive(m, now))

  useEffect(() => {
    if (messages.length < 2 || paused) return
    const t = window.setInterval(() => setIndex((i) => i + 1), ROTATE_MS)
    return () => window.clearInterval(t)
  }, [messages.length, paused])

  if (!messages.length) return null
  const active = index % messages.length

  return (
    <div
      className={styles.strip}
      data-season={season}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.inner}>
        {messages.map((m, i) => {
          const on = i === active
          return (
            <SmartLink
              key={m.id}
              href={m.cta.href}
              className={styles.message}
              data-active={on ? '' : undefined}
              aria-hidden={on ? undefined : true}
              tabIndex={on ? undefined : -1}
            >
              <span className={styles.dot} aria-hidden="true" />
              <span className={styles.text}>
                <span className={styles.long}>{m.text}</span>
                <span className={styles.short}>{m.short}</span>
              </span>
              <span className={styles.cta}>
                <span className={styles.ctaLabel}>{m.cta.label}</span>
                <span aria-hidden="true"> →</span>
              </span>
            </SmartLink>
          )
        })}
      </div>
    </div>
  )
}
