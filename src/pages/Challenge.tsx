import Button from '../components/Button'
import Media from '../components/Media'
import SectionHeader, { Eyebrow } from '../components/SectionHeader'
import WaitlistForm from '../components/WaitlistForm'
import { challenge } from '../data/challenge'
import { primaryLocation, telHref } from '../data/locations'
import { asset } from '../lib/url'
import styles from './Challenge.module.css'

const delay = (i: number) => ({ ['--reveal-delay' as string]: `${i * 80}ms` })

/** Waitlist landing page for the 42-Day Stoik Transformation Challenge: the offer and the form, the film, what's included, the community. */
export default function Challenge() {
  const { film, logo } = challenge
  return (
    <>
      <section className={styles.hero} aria-labelledby="challenge-title">
        <Media slot={challenge.image} fill priority sizes="100vw" className={styles.bg} />
        <div className={styles.overlay} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.copy} data-reveal>
            <Eyebrow>Waitlist · Next round</Eyebrow>
            {/* The official challenge logo is the page title; its alt text carries the name */}
            <h1 id="challenge-title" className={styles.logoTitle}>
              <img src={asset(logo.src)} width={logo.width} height={logo.height} alt={challenge.name} fetchPriority="high" />
            </h1>
            <p className="lead">{challenge.lead}</p>
            <ul role="list" className={styles.pillars} aria-label="The five pillars">
              {challenge.pillars.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div id="waitlist" className={styles.card}>
            <h2 className={styles.cardTitle}>Be first in line.</h2>
            <p className={styles.cardLead}>Join the waitlist and hear first when registration opens for the next round.</p>
            <WaitlistForm />
          </div>
        </div>
      </section>

      {film.src && (
        <section className={`section ${styles.ruled}`} aria-labelledby="challenge-film-title">
          <div className="container">
            <SectionHeader eyebrow="The film" id="challenge-film-title" title="Missing pieces. Found." lead="Why people stall, and how 42 days of coaching, nutrition and accountability change it." />
            <figure className={styles.film} data-reveal>
              {/* Plays only when tapped (with sound); captions are burned into the video */}
              <video
                className={styles.filmVideo}
                controls
                playsInline
                preload="none"
                poster={film.poster ? asset(`${film.poster}-1200.webp`) : undefined}
                aria-label={film.alt}
              >
                <source src={asset(film.src)} type="video/mp4" />
              </video>
              <figcaption className={styles.caption}>Watch with sound · {challenge.duration}</figcaption>
            </figure>
          </div>
        </section>
      )}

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
        </div>
      </section>

      <section className={`section ${styles.ruled}`} aria-labelledby="challenge-community-title">
        <div className="container">
          <SectionHeader eyebrow="Community" id="challenge-community-title" title="You won't do it alone." lead="Team Stoik coaches in your corner and a community that shows up with you for all 42 days." />
          <div className={styles.gallery}>
            {challenge.gallery.map((g, i) => (
              <div key={g.src} data-reveal style={delay(i % 3)}>
                <Media slot={g} className={styles.photo} sizes="(min-width: 900px) 30vw, 50vw" />
              </div>
            ))}
          </div>
          <div className={styles.closing}>
            <Button href="#waitlist" variant="light" size="lg" arrow>
              Join the waitlist
            </Button>
            <p className={styles.questions}>
              Questions? Call <a href={telHref(primaryLocation.phone)}>{primaryLocation.phone}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
