import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Experience from './components/Experience'
import SignatureDishes from './components/SignatureDishes'
import Reservation from './components/Reservation'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Celebrations from './components/Celebrations'
import AuthModal from './components/AuthModal'
import CheckoutModal from './components/CheckoutModal'
import AccountModal from './components/AccountModal'

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [pendingCheckout, setPendingCheckout] = useState(false)
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aahara-user')) || null
    } catch {
      return null
    }
  })
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aahara-cart')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('aahara-cart', JSON.stringify(cartItems))
  }, [cartItems])

  function addToCart(item) {
    setCartItems((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id)
      if (existing) {
        return current.map((cartItem) => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
      }
      return [...current, { ...item, quantity: 1 }]
    })
  }

  function changeQuantity(id, change) {
    setCartItems((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0))
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  function logout() {
    localStorage.removeItem('aahara-token')
    localStorage.removeItem('aahara-user')
    setUser(null)
  }

  function startCheckout() {
    setCartOpen(false)
    if (!user) {
      setPendingCheckout(true)
      setAuthOpen(true)
      return
    }
    setCheckoutOpen(true)
  }

  function handleAuthenticated(authenticatedUser) {
    setUser(authenticatedUser)
    if (pendingCheckout) {
      setPendingCheckout(false)
      setAuthOpen(false)
      setCheckoutOpen(true)
    }
  }

  return (
    <>
      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} user={user} onOpenAuth={() => setAuthOpen(true)} onOpenAccount={() => setAccountOpen(true)} onLogout={logout} />
      <main>
        <Hero />
        <SignatureDishes onAdd={addToCart} />
        <Menu onAdd={addToCart} />
        <Experience />
        <Reservation />
        <Testimonials />
        <Celebrations />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} items={cartItems} onClose={() => setCartOpen(false)} onChangeQuantity={changeQuantity} onCheckout={startCheckout} />
      <AuthModal open={authOpen} onClose={() => { setAuthOpen(false); setPendingCheckout(false) }} onAuthenticated={handleAuthenticated} />
      <CheckoutModal open={checkoutOpen} items={cartItems} user={user} onClose={() => setCheckoutOpen(false)} onBack={() => { setCheckoutOpen(false); setCartOpen(true) }} onComplete={() => setCartItems([])} />
      <AccountModal open={accountOpen} onClose={() => setAccountOpen(false)} user={user} />
    </>
  )
}

export default App