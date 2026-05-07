import { location } from '../../data/content'
import styles from './Location.module.css'

export default function Location() {
  return (
    <section id="ubicacion" className={styles.location}>
      <div className={`${styles.inner} container`}>
        <div className={styles.info} data-reveal>
          <span className={styles.label}>Dónde estamos</span>
          <h2 className={styles.title}>Ubicación</h2>

          <address className={styles.address}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            {location.address}
          </address>

          <a
            href={`tel:${location.phone.replace(/\s/g, '')}`}
            className={styles.phone}
          >
            {location.phone}
          </a>

          <div className={styles.actions}>
            <a
              href={location.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnMaps}
            >
              Abrir en Google Maps
            </a>
            <a
              href={location.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnWa}
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>

        <div className={styles.mapWrap} data-reveal style={{ '--reveal-delay': '150ms' }}>
          <iframe
            title="Ubicación Clöe Bakehouse"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.9559!2d-58.5637!3d-34.6505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcd3b6cace0001%3A0x405c5e5516f5a36d!2sBolívar%20501%2C%20Ramos%20Mejía%2C%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000"
            className={styles.map}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      </div>
    </section>
  )
}
