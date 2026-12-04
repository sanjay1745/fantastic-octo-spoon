import Button from '../components/Button'
import CoachGrid, { TeamStoikLogo } from '../components/CoachGrid'
import FaqList from '../components/FaqList'
import Media from '../components/Media'
import PageHero from '../components/PageHero'
import SectionHeader, { Eyebrow } from '../components/SectionHeader'
import SmartLink from '../components/SmartLink'
import TestimonialCard from '../components/TestimonialCard'
import { personalTraining, personalTrainingPage as page, teamLead } from '../data/coaching'
import { personalTrainers } from '../data/coaches'
import { faqsFor } from '../data/faq'
import { formatHours, primaryLocation as loc } from '../data/locations'
import { media } from '../data/media'
import { site } from '../data/site'
import { featuredTestimonials } from '../data/testimonials'
import { consultFor } from '../lib/cta'
import FinalCta from '../sections/FinalCta'
import styles from './PersonalTraining.module.css'

const delay = (i: number) => ({ ['--reveal-delay' as string]: `${i * 120}ms` })
const consult = consultFor('personal-training')

/**
 * Personal training landing page ("personal trainer Roseville").
 * Says "personal trainer(s)" and the city plainly in the H1 and headings; the deeper coaching menu stays on /coaching.
 */
export default function PersonalTraining() {
  const city = `${loc.address.city}, ${loc.address.region}`
  return (
    <>
      <PageHero
        top={<TeamStoikLogo />}
        image={page.hero}
        eyebrow={`Personal training · ${city}`}
        title={`Personal trainers in ${loc.address.city}.`}
        lead={`One-on-one coaching with Team Stoik at ${site.name}. For everyday people who want to look and feel their best, and for competitors preparing for the stage.`}
      >
        <div className={styles.heroActions}>
          <Button href={consult} variant="light" size="lg" arrow>
            Book a free consultation
          </Button>
        </div>
      </PageHero>

      {/* What personal training is */}
      <section className="section" aria-labelledby="pt-what-title">
        <div className={`container ${styles.split}`}>
          <Media slot={page.photo} className={styles.splitMedia} sizes="(min-width: 900px) 45vw, 100vw" />
          <div className={styles.splitBody} data-reveal>
            <Eyebrow>One-on-one</Eyebrow>
            <h2 id="pt-what-title" className="h2">
              A coach in your corner.
            </h2>
            <p className="lead">{personalTraining.summary}</p>
            <p className="muted">{personalTraining.body}</p>
            <ul role="list" className={styles.points}>
              {personalTraining.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className={styles.note}>Pricing is shared at your free consultation.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={`section ${styles.ruled}`} aria-labelledby="pt-how-title">
        <div className="container">
          <SectionHeader eyebrow="How it works" id="pt-how-title" title="Three steps to your first session." />
          <ol className={styles.steps}>
            {page.steps.map((s, i) => (
              <li key={s.title} className={styles.step} data-reveal style={delay(i)}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for */}
      <section className={`section ${styles.ruled}`} aria-labelledby="pt-who-title">
        <div className="container">
          <SectionHeader
            eyebrow="Who it's for"
            id="pt-who-title"
            title="The mirror or the stage."
            lead="Whether you want to look and feel your best or you are getting ready to compete, you get the same standard."
          />
          <ul role="list" className={styles.audiences}>
            {page.audiences.map((a, i) => (
              <li key={a.title} className={styles.audience} data-reveal style={delay(i)}>
                <h3 className="h3">{a.title}</h3>
                <p className="muted">{a.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The trainers */}
      <section className={`section ${styles.ruled}`} aria-labelledby="pt-team-title">
        <div className="container">
          <SectionHeader
            eyebrow="The team"
            id="pt-team-title"
            title={`Meet your ${loc.address.city} trainers.`}
            lead={
              <>
                Team Stoik coaches, led by {teamLead.title} <strong className={styles.leadName}>{teamLead.name}</strong>.
              </>
            }
          />
          <div className={styles.team}>
            <CoachGrid link={false} coaches={personalTrainers} role="Personal trainer" />
          </div>
        </div>
      </section>

      {/* Results */}
      <section className={`section ${styles.ruled}`} aria-labelledby="pt-results-title">
        <div className="container">
          <SectionHeader eyebrow="Results" id="pt-results-title" title="Team Stoik clients, in their words." />
          <ul role="list" className={styles.stories}>
            {featuredTestimonials.map((t, i) => (
              <li key={t.id} data-reveal style={delay(i)}>
                <TestimonialCard t={t} />
              </li>
            ))}
          </ul>
          <div className={styles.more}>
            <Button href="/reviews" variant="ghost" arrow>
              More reviews
            </Button>
          </div>
        </div>
      </section>

      {/* Where you train */}
      <section className="section" aria-labelledby="pt-gym-title">
        <div className="container">
          <div className={styles.band} data-reveal>
            <div>
              <h2 id="pt-gym-title" className="h3">
                Where you'll train.
              </h2>
              <p className="muted">
                {site.name}, {loc.address.street}, {city}. Skelcore equipment, a recovery room with infrared sauna and cold plunges, and a
                private posing room. Open {loc.hours.map((h) => `${h.label} ${formatHours(h)}`).join(' · ')}.
              </p>
            </div>
            <Button href="/the-gym" variant="light" arrow>
              See the gym
            </Button>
          </div>
          <p className={styles.alsoOnline}>
            Not local? <SmartLink href="/coaching#online-coaching">Team Stoik coaches online too.</SmartLink>
          </p>
        </div>
      </section>

      <section className={`section ${styles.ruled}`} aria-labelledby="pt-faq-title">
        <div className={`container ${styles.faqGrid}`}>
          <SectionHeader eyebrow="FAQ" id="pt-faq-title" title="Personal training questions." />
          <FaqList items={faqsFor('personal-training')} />
        </div>
      </section>

      <FinalCta
        title="Start with a free consultation."
        lead="Tell us your goals. We'll match you with the right trainer."
        primary={{ href: consult, label: 'Book a free consultation' }}
        join={false}
        image={media.coachingGroup}
      />
    </>
  )
}
