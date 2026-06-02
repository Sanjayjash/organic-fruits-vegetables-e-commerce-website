import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import CartDrawer from '../cart/CartDrawer'
import useCartStore from '../../store/cartStore'

export default function Layout() {
  const location = useLocation()
  const closeCart = useCartStore((s) => s.closeCart)

  // Close cart on route change
  useEffect(() => {
    closeCart()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, closeCart])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
