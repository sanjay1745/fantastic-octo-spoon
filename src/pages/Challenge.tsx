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
  const { film, logo, levels, membershipOffer } = challenge
  const offerUpTo = levels.findIndex((l) => l.id === membershipOffer.from)
  return (
    <>
      <section className={styles.hero} aria-labelledby="challenge-title">
        <Media slot={challenge.image} fill priority sizes="100vw" className={styles.bg} />
        <div className={styles.overlay} aria-hidden="true" />
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.copy} data-reveal>
            <Eyebrow>Next round · Starts {challenge.starts.label}</Eyebrow>
            {/* The official challenge logo is the page title; its alt text carries the name */}
            <h1 id="challenge-title" className={styles.logoTitle}>
              <img src={asset(logo.src)} width={logo.width} height={logo.height} alt={challenge.name} fetchPriority="high" />
            </h1>
            <dl className={styles.dates}>
              <div>
                <dt>Registration opens</dt>
                <dd>{challenge.registrationOpens.label}</dd>
              </div>
              <div>
                <dt>Challenge begins</dt>
                <dd>{challenge.starts.label}</dd>
              </div>
            </dl>
            <p className="lead">{challenge.lead}</p>
            <ul role="list" className={styles.pillars} aria-label="The five pillars">
              {challenge.pillars.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div id="waitlist" className={styles.card}>
            <h2 className={styles.cardTitle}>Be first in line.</h2>
            <p className={styles.cardLead}>Registration opens {challenge.registrationOpens.label}. Join the waitlist and hear the moment it does.</p>
            <p className={styles.offer}>{membershipOffer.callout}</p>
            <WaitlistForm />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="challenge-levels-title">
        <div className="container">
          <SectionHeader
            eyebrow="Levels"
            id="challenge-levels-title"
            title="Choose your level."
            lead="Every level is the full 42-day challenge. Each one adds more coaching, from Foundation up to one-on-one with Jeremy."
          />
          {/* Comparison: most (left) to least (right). Scrolls sideways on phones with the feature column pinned. */}
          <div className={styles.compareWrap} role="region" aria-labelledby="challenge-levels-title" tabIndex={0}>
            <table className={styles.compare}>
              <caption className="visually-hidden">What each challenge level includes, from the most to the least</caption>
              <thead>
                <tr>
                  <td className={styles.corner} />
                  {levels.map((l, i) => (
                    <th key={l.id} scope="col" className={styles.levelCol} data-top={i === 0 ? '' : undefined}>
                      {l.badge && <span className={styles.badge}>{l.badge}</span>}
                      <span className={styles.levelName}>{l.name}</span>
                      <span className={styles.levelHeadline}>{l.headline}</span>
                    </th>
                  ))}
                </tr>
                {/* Offer tags get their own row so they line up across levels */}
                <tr className={styles.perkRow}>
                  <td className={styles.corner} />
                  {levels.map((l, i) => (
                    <td key={l.id} className={styles.cell} data-top={i === 0 ? '' : undefined}>
                      {i <= offerUpTo && <span className={styles.perk}>{membershipOffer.tag}</span>}
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {challenge.features.map((f) => {
                  const upTo = levels.findIndex((l) => l.id === f.from)
                  return (
                    <tr key={f.label}>
                      <th scope="row" className={styles.feature}>
                        {f.label}
                      </th>
                      {levels.map((l, i) => (
                        <td key={l.id} className={styles.cell} data-top={i === 0 ? '' : undefined}>
                          {i <= upTo ? (
                            <svg className={styles.check} viewBox="0 0 20 20" role="img" aria-label="Included">
                              <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          ) : (
                            <span className={styles.none} role="img" aria-label="Not included">
                              –
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className={styles.swipe} aria-hidden="true">
            Swipe to compare →
          </p>
        </div>
      </section>

      {film.src && (
        <section className={`section ${styles.ruled}`} aria-labelledby="challenge-film-title">
          <div className="container">
            <SectionHeader eyebrow="What it is" id="challenge-film-title" title="Missing pieces. Found." lead="Why people stall, and how 42 days of coaching, nutrition and accountability change it." />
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

      <section className={`section ${styles.ruled}`} aria-labelledby="challenge-includes-title">
        <div className="container">
          <SectionHeader eyebrow="Every level" id="challenge-includes-title" title="Six weeks. Everything you need." />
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
            <p className={styles.footnote}>{membershipOffer.footnote}</p>
          </div>
        </div>
      </section>
    </>
  )
}
