import { location, social } from '../../data/content'
import styles from './Footer.module.css'

const NAV_LINKS = [
  { href: '#inicio',    label: 'Inicio' },
  { href: '#menu',      label: 'Menú' },
  { href: '#galeria',   label: 'Galería' },
  { href: '#faq',       label: 'FAQ' },
  { href: '#ubicacion', label: 'Ubicación' },
]

const goTo = (e, href) => {
  e.preventDefault()
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>

        <div className={styles.brand}>
          <a href="#inicio" className={styles.logo} onClick={(e) => goTo(e, '#inicio')}>
            Clöe Bakehouse
          </a>
          <p className={styles.tagline}>Pastelería artesanal & café de especialidad en Ramos Mejía.</p>
          <div className={styles.socials}>
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
          </div>
        </div>

        <nav className={styles.nav} aria-label="Navegación del pie">
          <span className={styles.colTitle}>Navegación</span>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={styles.link} onClick={(e) => goTo(e, href)}>
              {label}
            </a>
          ))}
        </nav>

        <address className={styles.contact}>
          <span className={styles.colTitle}>Contacto</span>
          <span>{location.address}</span>
          <a href={`tel:${location.phone.replace(/\s/g, '')}`}>{location.phone}</a>
          <a href={location.whatsapp} target="_blank" rel="noopener noreferrer">
            Consultar por WhatsApp
          </a>
        </address>

      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Clöe Bakehouse. Todos los derechos reservados.</span>
        <p className={styles.devCredit}>
          Desarrollado por{' '}
          <a href="https://lucas-romero-mi-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">
            Lucas Agustín Romero
          </a>
        </p>
      </div>
    </footer>
  )
}
