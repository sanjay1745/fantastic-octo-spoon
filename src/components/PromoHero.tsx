import { type ReactNode, useEffect, useRef, useState } from 'react'
import type { Season } from '../data/season'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { asset } from '../lib/url'
import Media from './Media'
import { Eyebrow } from './SectionHeader'
import styles from './PromoHero.module.css'

interface Props {
  hero: NonNullable<Season['membershipsHero']>
  /** Buttons under the lead */
  children?: ReactNode
}

/** "$0 enrollment." → "$0 <silver>enrollment.</silver>" */
function accentLast(title: string) {
  const i = title.lastIndexOf(' ')
  if (i < 0) return title
  return (
    <>
      {title.slice(0, i)} <span className={styles.accent}>{title.slice(i + 1)}</span>
    </>
  )
}

/**
 * Seasonal page header: the offer on the left, a vertical video loop on the right (stacked on phones).
 * The poster is the first paint; the video starts after hydration and fades in once playing. Reduced motion: poster only.
 */
export default function PromoHero({ hero, children }: Props) {
  const { video } = hero
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (reduced) v.pause()
    else v.play().catch(() => {})
  }, [reduced])

  return (
    <section className={styles.hero} aria-labelledby="promo-hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy} data-reveal>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="promo-hero-title" className={`display ${styles.title}`}>
            {accentLast(hero.title)}
          </h1>
          <p className="lead">{hero.lead}</p>
          {children}
          {hero.fine && <p className={styles.fine}>{hero.fine}</p>}
        </div>

        <div className={styles.media}>
          {video.poster && (
            <Media slot={{ kind: 'image', src: video.poster, alt: '', label: '', aspect: '9 / 16' }} fill priority sizes="(min-width: 900px) 24rem, 100vw" />
          )}
          {video.src && (
            <video
              ref={ref}
              className={styles.video}
              data-playing={playing ? '' : undefined}
              muted
              loop
              playsInline
              preload="none"
              aria-label={video.alt}
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src={asset(video.src)} type="video/mp4" />
            </video>
          )}
        </div>
      </div>
    </section>
  )
}
