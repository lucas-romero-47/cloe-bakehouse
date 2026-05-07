import { about } from '../../data/content'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.about}>
      <div className={`${styles.inner} container`}>
        <div className={styles.decorLine} data-reveal aria-hidden="true" />

        <div className={styles.grid}>
          <div className={styles.left} data-reveal style={{ '--reveal-delay': '100ms' }}>
            <span className={styles.label}>Nuestra historia</span>
            <blockquote className={styles.quote}>{about.quote}</blockquote>
          </div>

          <div className={styles.right} data-reveal style={{ '--reveal-delay': '200ms' }}>
            {about.paragraphs.map((p, i) => (
              <p key={i} className={styles.text}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className={styles.figureRow} aria-hidden="true">
          <div className={styles.figure} />
          <div className={styles.figure} />
          <div className={styles.figure} />
        </div>
      </div>
    </section>
  )
}
