import { useCart } from '../../context/CartContext'
import styles from './CartDrawer.module.css'

const PHONE = '5491161236647'

function formatPrice(price) {
  return '$' + price.toLocaleString('es-AR')
}

function buildWhatsAppUrl(items, total) {
  const lines = items.map((i) => `• ${i.qty}x ${i.name} — ${formatPrice(i.price * i.qty)}`)
  const msg = [
    '¡Hola! Quiero hacer el siguiente pedido:',
    '',
    ...lines,
    '',
    `Total: ${formatPrice(total)}`,
    '',
    'Aguardo su respuesta. ¡Muchas gracias!',
  ].join('\n')
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`
}

export default function CartDrawer({ open, onClose }) {
  const { items, add, remove, clear, total } = useCart()

  return (
    <>
      <div
        className={`${styles.backdrop} ${open ? styles.backdropVisible : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`} aria-label="Carrito">
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>Tu pedido</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar carrito">✕</button>
        </div>

        {items.length === 0 ? (
          <p className={styles.empty}>Tu carrito está vacío.</p>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.name} className={styles.listItem}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemSubtotal}>{formatPrice(item.price * item.qty)}</span>
                  </div>
                  <div className={styles.qty}>
                    <button className={styles.qtyBtn} onClick={() => remove(item.name)} aria-label="Quitar uno">−</button>
                    <span className={styles.qtyNum}>{item.qty}</span>
                    <button className={styles.qtyBtn} onClick={() => add(item)} aria-label="Agregar uno">+</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Total</span>
                <span className={styles.totalAmount}>{formatPrice(total)}</span>
              </div>
              <a
                href={buildWhatsAppUrl(items, total)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.confirmBtn}
                onClick={clear}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Enviar pedido por WhatsApp
              </a>
              <button className={styles.clearBtn} onClick={clear}>Vaciar carrito</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
