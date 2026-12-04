import Button from '../components/Button'
import CoachGrid from '../components/CoachGrid'
import Media from '../components/Media'
import SectionHeader, { Eyebrow } from '../components/SectionHeader'
import { type Coach, personalTrainers } from '../data/coaches'
import { media } from '../data/media'
import { primaryLocation as loc } from '../data/locations'
import { consultFor } from '../lib/cta'
import { asset } from '../lib/url'
import FinalCta from '../sections/FinalCta'
import styles from './CoachProfile.module.css'

/** A coach's page (/coaches/<slug>): portrait, key facts and their bio in their own words. */
export default function CoachProfile({ coach }: { coach: Coach }) {
  const profile = coach.profile!
  const first = coach.name.split(' ')[0]
  const isTrainer = personalTrainers.some((c) => c.slug === coach.slug)
  const consult = consultFor(isTrainer ? 'personal-training' : 'coaching')
  const others = (isTrainer ? personalTrainers : []).filter((c) => c.slug !== coach.slug)

  return (
    <>
      <section className={styles.hero} aria-labelledby="coach-name">
        <div className={`container ${styles.heroGrid}`}>
          <Media slot={coach.photo} priority className={styles.portrait} sizes="(min-width: 900px) 40vw, 100vw" />
          <div className={styles.heroBody} data-reveal>
            <Eyebrow>{`${isTrainer ? 'Personal trainer' : 'Coach'} · ${loc.address.city}, ${loc.address.region}`}</Eyebrow>
            <h1 id="coach-name" className={`h1 ${styles.name}`}>
              {coach.name}
            </h1>
            <p className="lead">{profile.headline}.</p>
            {coach.specialties.length > 0 && (
              <ul role="list" className={styles.tags} aria-label="Specialties">
                {coach.specialties.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            )}
            <dl className={styles.highlights}>
              {profile.highlights.map((h) => (
                <div key={h.label}>
                  <dt>{h.value}</dt>
                  <dd>{h.label}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.actions}>
              <Button href={consult} variant="light" size="lg" arrow>
                Train with {first}
              </Button>
            </div>
            <p className={styles.note}>Book a free consultation. Pricing is shared there.</p>
          </div>
        </div>
      </section>

      {profile.quote && (
        <section className={`section ${styles.quoteSection}`} aria-label={`${first}'s philosophy`}>
          <div className="container">
            <blockquote className={styles.quote} data-reveal>
              <p>“{profile.quote}”</p>
              <footer>{coach.name}</footer>
            </blockquote>
          </div>
        </section>
      )}

      {(profile.intro || profile.gallery?.length) && (
        <section className={`section ${styles.ruledBottom}`} aria-labelledby="coach-media-title">
          <div className="container">
            <SectionHeader eyebrow="On the floor" id="coach-media-title" title={`See ${first} coach.`} />
            <div className={styles.mediaGrid}>
              {profile.intro?.src && (
                <figure className={styles.intro} data-reveal>
                  {/* Plays only when tapped (with sound); captions are burned into the video */}
                  <video
                    className={styles.introVideo}
                    controls
                    playsInline
                    preload="none"
                    poster={profile.intro.poster ? asset(`${profile.intro.poster}-800.webp`) : undefined}
                    aria-label={profile.intro.alt}
                  >
                    <source src={asset(profile.intro.src)} type="video/mp4" />
                  </video>
                  <figcaption className={styles.caption}>Meet {first} · with sound</figcaption>
                </figure>
              )}
              {profile.gallery?.map((g) => (
                <Media key={g.src} slot={g} className={styles.photo} sizes="(min-width: 1000px) 30vw, 50vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section ${styles.bioSection}`} aria-labelledby="bio-title">
        <div className={`container ${styles.bioGrid}`}>
          <div className={styles.bioIntro}>
            <SectionHeader eyebrow="Bio" id="bio-title" title={`Meet ${first}.`} />
          </div>
          <div className={styles.bio}>
            {profile.sections.map((s) => (
              <article key={s.title} className={styles.bioPart} data-reveal>
                <h3 className="h3">{s.title}</h3>
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className={`section ${styles.ruled}`} aria-labelledby="more-trainers-title">
          <div className="container">
            <SectionHeader eyebrow="The team" id="more-trainers-title" title={`More ${loc.address.city} personal trainers.`} />
            <CoachGrid link={false} coaches={others} role="Personal trainer" />
            <div className={styles.more}>
              <Button href="/personal-training" variant="ghost" arrow>
                About personal training
              </Button>
            </div>
          </div>
        </section>
      )}

      <FinalCta
        title={`Train with ${first}.`}
        lead="Start with a free consultation. Tell us your goals and we'll build the plan around them."
        primary={{ href: consult, label: 'Book a free consultation' }}
        join={false}
        image={media.coachingGroup}
      />
    </>
  )
}
