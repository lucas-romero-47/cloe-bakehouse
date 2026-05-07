import { useState } from 'react'
import { menuSections } from '../../data/menuData'
import { useCart } from '../../context/CartContext'
import styles from './Menu.module.css'

const ITEMS_VISIBLE = 8

function formatPrice(price) {
  return '$' + price.toLocaleString('es-AR')
}

const SECTION_IMAGES = {
  desayuno: '/img/medialunas.webp',
  almuerzo: '/img/hamburguesas.webp',
}

function MenuCard({ item, sectionId }) {
  const imgSrc = SECTION_IMAGES[sectionId]
  const { add, remove, items } = useCart()
  const cartItem = items.find((i) => i.name === item.name)

  return (
    <article className={styles.card}>
      <img
        className={styles.cardImg}
        src={imgSrc}
        alt={item.name}
        loading="lazy"
      />
      <div className={styles.cardBody}>
        <span className={styles.cardName}>{item.name}</span>
        {item.description && (
          <p className={styles.cardDesc}>{item.description}</p>
        )}
        <div className={styles.cardFooter}>
          <span className={styles.cardPrice}>{formatPrice(item.price)}</span>
          {cartItem ? (
            <div className={styles.stepper} role="group" aria-label={`Cantidad de ${item.name}`}>
              <button
                className={styles.stepperBtn}
                onClick={() => remove(item.name)}
                aria-label="Quitar uno"
              >−</button>
              <span className={styles.stepperQty}>{cartItem.qty}</span>
              <button
                className={styles.stepperBtn}
                onClick={() => add(item)}
                aria-label="Agregar uno más"
              >+</button>
            </div>
          ) : (
            <button
              className={styles.addBtn}
              onClick={() => add(item)}
              aria-label={`Agregar ${item.name} al carrito`}
            >
              + Agregar
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Menu() {
  const [activeSectionId, setActiveSectionId] = useState(menuSections[0].id)
  const [expanded, setExpanded] = useState(false)

  const activeSection = menuSections.find((s) => s.id === activeSectionId)
  const allItems = activeSection.categories.flatMap((c) => c.items)
  const visibleItems = expanded ? allItems : allItems.slice(0, ITEMS_VISIBLE)
  const hasMore = allItems.length > ITEMS_VISIBLE

  function handleTabChange(id) {
    setActiveSectionId(id)
    setExpanded(false)
  }

  return (
    <section id="menu" className={styles.menu}>
      <div className={`${styles.inner} container`}>
        <div className={styles.header} data-reveal>
          <span className={styles.label}>Lo que hacemos</span>
          <h2 className={styles.title}>Nuestra carta</h2>
        </div>

        <div className={styles.tabs} role="tablist" data-reveal style={{ '--reveal-delay': '100ms' }}>
          {menuSections.map((section) => (
            <button
              key={section.id}
              role="tab"
              aria-selected={section.id === activeSectionId}
              className={`${styles.tab} ${section.id === activeSectionId ? styles.tabActive : ''}`}
              onClick={() => handleTabChange(section.id)}
            >
              {section.label}
            </button>
          ))}
        </div>

        <div key={activeSectionId} className={styles.grid}>
          {visibleItems.map((item) => (
            <MenuCard key={item.name} item={item} sectionId={activeSectionId} />
          ))}
        </div>

        {hasMore && (
          <div className={styles.showMoreWrap}>
            <button
              className={styles.showMore}
              onClick={() => setExpanded((e) => !e)}
            >
              {expanded ? 'Ver menos' : `Ver más productos`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
