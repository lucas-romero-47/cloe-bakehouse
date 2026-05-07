import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      videoRef.current
    ) {
      videoRef.current.pause()
    }
  }, [])

  return (
    <section id="inicio" className={styles.hero}>
      <video
        ref={videoRef}
        className={styles.videoBg}
        src="/video/video1.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className={styles.videoOverlay} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <div className={`${styles.content} container`}>
        <p className={styles.eyebrow}>Ramos Mejía · Desde 2016</p>

        <h1 className={styles.title}>
          <span className={styles.titleMain}>Clöe</span>
          <em className={styles.titleItalic}>Bakehouse</em>
        </h1>

        <p className={styles.tagline}>
          Café de especialidad&nbsp;&nbsp;·&nbsp;&nbsp;Pastelería artesanal&nbsp;&nbsp;·&nbsp;&nbsp;Burgers
        </p>

        <div className={styles.actions}>
          <a href="#menu" className={styles.btnPrimary}>
            Ver menú
          </a>
          <a href="#ubicacion" className={styles.btnSecondary}>
            Cómo llegar
          </a>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
