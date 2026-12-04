import { type Coach, coachPath, coaches as allCoaches } from '../data/coaches'
import SmartLink from './SmartLink'
import { asset } from '../lib/url'
import Button from './Button'
import styles from './CoachGrid.module.css'
import Media from './Media'

/** The Team Stoik wordmark (official artwork, PNG source). */
export function TeamStoikLogo({ className }: { className?: string }) {
  return (
    <img
      className={[styles.logo, className].filter(Boolean).join(' ')}
      src={asset('brand/team-stoik.webp')}
      alt="Team Stoik"
      width={720}
      height={170}
      decoding="async"
    />
  )
}

interface Props {
  /** Show the "Meet the coaches" link (hide it on the coaching page itself) */
  link?: boolean
  /** Which coaches to show (default: the whole team) */
  coaches?: Coach[]
  /** Label under each name, in place of the coach's role */
  role?: string
}

/** Team Stoik roster with portraits. */
export default function CoachGrid({ link = true, coaches = allCoaches, role }: Props) {
  return (
    <div>
      <ul role="list" className={`${styles.grid} ${coaches.length === 3 ? styles.three : ''}`}>
        {coaches.map((c, i) => {
          const card = (
            <>
              <Media slot={c.photo} className={styles.portrait} sizes="(min-width: 900px) 22vw, (min-width: 640px) 30vw, 45vw" />
              <p className={styles.name}>{c.name}</p>
              <p className={styles.role}>{role ?? c.role}</p>
            </>
          )
          const href = coachPath(c)
          return (
            <li key={c.slug} data-reveal style={{ ['--reveal-delay' as string]: `${(i % 4) * 60}ms` }}>
              {/* Coaches with a bio link to their page */}
              {href ? (
                <SmartLink href={href} className={styles.link}>
                  {card}
                  <span className={styles.view} aria-hidden="true">
                    View profile →
                  </span>
                </SmartLink>
              ) : (
                card
              )}
            </li>
          )
        })}
      </ul>
      {link && (
        <div className={styles.more}>
          <Button href="/coaching#team" variant="ghost" size="sm" arrow>
            Meet the coaches
          </Button>
        </div>
      )}
    </div>
  )
}
