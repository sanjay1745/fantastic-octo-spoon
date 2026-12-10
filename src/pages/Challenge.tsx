import Media from '../components/Media'
import SectionHeader, { Eyebrow } from '../components/SectionHeader'
import WaitlistForm from '../components/WaitlistForm'
import { challenge } from '../data/challenge'
import { primaryLocation, telHref } from '../data/locations'
import styles from './Challenge.module.css'

const delay = (i: number) => ({ ['--reveal-delay' as string]: `${i * 80}ms` })

/** Waitlist landing page for the 42-Day Stoik Transformation Challenge. Short by design: the offer, the form, what's included. */
export default function Challenge() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="challenge-title">
        <Media slot={challenge.image} fill priority sizes="100vw" className={styles.bg} />
        <div className={styles.overlay} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.copy} data-reveal>
            <Eyebrow>Waitlist · Next round</Eyebrow>
            <h1 id="challenge-title" className={`h1 ${styles.title}`}>
              42-Day Transformation <span className={styles.accent}>Challenge.</span>
            </h1>
            <p className="lead">{challenge.lead}</p>
            <ul role="list" className={styles.pillars} aria-label="The five pillars">
              {challenge.pillars.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Be first in line.</h2>
            <p className={styles.cardLead}>Join the waitlist and hear first when registration opens for the next round.</p>
            <WaitlistForm />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="challenge-includes-title">
        <div className="container">
          <SectionHeader eyebrow="What you get" id="challenge-includes-title" title="Six weeks. Everything you need." />
          <ul role="list" className={styles.includes}>
            {challenge.includes.map((item, i) => (
              <li key={item.title} className={styles.include} data-reveal style={delay(i)}>
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h4">{item.title}</h3>
                <p className="muted">{item.body}</p>
              </li>
            ))}
          </ul>
          <p className={styles.questions}>
            Questions? Call <a href={telHref(primaryLocation.phone)}>{primaryLocation.phone}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
