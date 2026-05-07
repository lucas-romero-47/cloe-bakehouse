import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#galeria', label: 'Galería' },
  { href: '#faq', label: 'FAQ' },
  { href: '#ubicacion', label: 'Ubicación' },
]

const WA_HREF = 'https://wa.me/5491139663210?text=Hola%2C%20quiero%20hacer%20una%20consulta'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`${styles.inner} container`}>
          <a href="#inicio" className={styles.logo} onClick={(e) => goTo(e, '#inicio')}>
            Clöe Bakehouse
          </a>

          <nav className={styles.nav} aria-label="Navegación principal">
            {NAV_LINKS.map(({ href, label }) => (
              <a key={href} href={href} className={styles.link} onClick={(e) => goTo(e, href)}>
                {label}
              </a>
            ))}
            <a href={WA_HREF} className={styles.cta} target="_blank" rel="noopener noreferrer">
              Consultar
            </a>
          </nav>

          <button
            className={`${styles.hamburger} ${open ? styles.hamburgerOpen : ''}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile overlay outside header to avoid stacking context constraints */}
      <div
        className={`${styles.mobileOverlay} ${open ? styles.overlayOpen : ''}`}
        aria-hidden={!open}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a key={href} href={href} className={styles.overlayLink} onClick={(e) => goTo(e, href)}>
            {label}
          </a>
        ))}
        <a
          href={WA_HREF}
          className={styles.overlayCta}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Consultar
        </a>
      </div>
    </>
  )
}
