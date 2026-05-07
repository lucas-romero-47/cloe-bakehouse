import { useEffect, useState } from 'react'
import { initReveal } from './utils/reveal'
import { CartProvider } from './context/CartContext'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Menu from './components/Menu/Menu'
import Gallery from './components/Gallery/Gallery'
import FAQ from './components/FAQ/FAQ'
import Services from './components/Services/Services'
import Location from './components/Location/Location'
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton'
import CartFab from './components/Cart/CartFab'
import CartDrawer from './components/Cart/CartDrawer'
import Footer from './components/Footer/Footer'

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false)
  useEffect(() => { initReveal() }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <FAQ />
        <Services />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
      <CartFab onClick={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  )
}
