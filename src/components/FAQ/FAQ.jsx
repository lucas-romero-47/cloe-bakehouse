import { useState } from 'react'
import { faqs } from '../../data/faqData'
import styles from './FAQ.module.css'

const ChevronIcon = ({ open }) => (
  <svg
    className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function FAQ() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <section id="faq" className={styles.faq}>
      <div className={`${styles.inner} container`}>

        <div className={styles.header} data-reveal>
          <span className={styles.label}>Respondemos tus dudas</span>
          <h2 className={styles.title}>Preguntas frecuentes</h2>
        </div>

        <dl className={styles.list}>
          {faqs.map((item, i) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id} className={styles.item} data-reveal data-open={isOpen || undefined} style={{ '--reveal-delay': `${i * 60}ms` }}>
                <dt>
                  <button
                    className={styles.question}
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                  >
                    <span>{item.question}</span>
                    <ChevronIcon open={isOpen} />
                  </button>
                </dt>
                <dd
                  id={`faq-answer-${item.id}`}
                  className={styles.answer}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </dd>
              </div>
            )
          })}
        </dl>

      </div>
    </section>
  )
}
