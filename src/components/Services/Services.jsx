import { services } from '../../data/content'
import styles from './Services.module.css'

const ROMAN = ['I', 'II', 'III']

export default function Services() {
  return (
    <section className={styles.services}>
      <div className={`${styles.inner} container`}>
        <div className={styles.header} data-reveal>
          <span className={styles.label}>Por qué elegirnos</span>
          <h2 className={styles.title}>Lo que nos hace distintos</h2>
        </div>

        <div className={styles.pillars}>
          {services.pillars.map((p, i) => (
            <div key={p.title} className={styles.pillar} data-reveal style={{ '--reveal-delay': `${i * 120}ms` }}>
              <span className={styles.pillarIndex}>{ROMAN[i]}</span>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.stats}>
          {services.stats.map((s, i) => (
            <div key={s.label} className={styles.stat} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }}>
              <span className={styles.statNumber}>{s.number}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
