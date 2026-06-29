import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export default function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/collection', label: 'Collection' },
    { to: '/about', label: 'About' },
  ]

  return (
    <div className="min-h-screen relative">
      {/* Floating Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled || !isHome ? 'rgba(0,0,0,0.85)' : 'transparent',
          backdropFilter: scrolled || !isHome ? 'blur(12px)' : 'none',
          borderBottom: scrolled || !isHome ? '1px solid rgba(255,255,255,0.08)' : 'none',
        }}
      >
        <div className="flex items-center justify-between px-4 sm:px-8 py-4">
          <Link to="/" className="flex items-center gap-2 group">
            <span
              className="text-xs font-semibold uppercase tracking-widest text-white transition-opacity group-hover:opacity-80"
              style={{ letterSpacing: '0.18em' }}
            >
              TOONHUB
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden sm:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-xs font-medium uppercase tracking-wider text-white/70 hover:text-white transition-colors duration-200"
                style={{
                  opacity: location.pathname === link.to ? 1 : 0.7,
                  borderBottom: location.pathname === link.to ? '1px solid white' : 'none',
                  paddingBottom: '2px',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/collection"
              className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-black bg-white hover:bg-white/85 transition-colors duration-200"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile Burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden text-white p-1"
            aria-label="Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="sm:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-xl flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="py-3 text-sm font-medium uppercase tracking-wider text-white/80 hover:text-white border-b border-white/5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/collection"
              className="mt-2 py-3 text-center text-sm font-semibold uppercase tracking-wider text-black bg-white rounded-full"
            >
              Shop Now
            </Link>
          </div>
        )}
      </nav>

      {/* Page Content */}
      {children}
    </div>
  )
}
