import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { cartCount } = useCart()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const { pathname }              = useLocation()

  // Transparent on home hero, solid elsewhere
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const navBase  = 'text-2xs tracking-widest2 uppercase font-sans font-500 transition-colors duration-200'
  const navColor = (isHome && !scrolled)
    ? 'text-white/80 hover:text-white'
    : 'text-brand-gray hover:text-brand-dark'

  const links = [
    { to: '/',        label: 'Home'    },
    { to: '/shop',    label: 'Shop'    },
    { to: '/about',   label: 'About'   },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        ${(isHome && !scrolled) ? 'bg-transparent' : 'bg-beige-50/95 backdrop-blur-md border-b border-brand-line'}
      `}>
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex flex-col items-start leading-none">
            <span className={`font-serif text-xl md:text-2xl font-light tracking-widest2 transition-colors duration-300
              ${(isHome && !scrolled) ? 'text-white' : 'text-brand-dark'}`}>
              ARAWEAR
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-10">
            {links.map(({ to, label }) => (
              <NavLink
                key={to} to={to}
                className={({ isActive }) =>
                  `${navBase} ${navColor} ${isActive ? 'border-b border-current pb-px' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right: cart + hamburger */}
          <div className="flex items-center gap-6">
            {/* Cart icon */}
            <Link to="/cart" className="relative group">
              <svg
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                strokeWidth={1.5} stroke="currentColor"
                className={`w-5 h-5 transition-colors duration-200
                  ${(isHome && !scrolled) ? 'text-white' : 'text-brand-dark'}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993
                     l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125
                     1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0
                     015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-brand-dark text-white
                                 text-2xs flex items-center justify-center font-sans font-500 leading-none">
                  {cartCount}
                </span>
              )}
            </Link>

          
            <button
              className="md:hidden flex flex-col justify-center items-center w-6 h-6 gap-1.5"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-px transition-all duration-300
                ${(isHome && !scrolled) ? 'bg-white' : 'bg-brand-dark'}
                ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px transition-all duration-300
                ${(isHome && !scrolled) ? 'bg-white' : 'bg-brand-dark'}
                ${menuOpen ? 'w-0 opacity-0' : 'w-5'}`} />
              <span className={`block w-5 h-px transition-all duration-300
                ${(isHome && !scrolled) ? 'bg-white' : 'bg-brand-dark'}
                ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`
        fixed inset-0 z-40 flex flex-col bg-beige-50 transition-transform duration-400
        ${menuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:hidden
      `}>
        <div className="h-16 flex items-center px-6 border-b border-brand-line">
          <span className="font-serif text-xl tracking-widest2 text-brand-dark">ARAWEAR</span>
        </div>
        <nav className="flex flex-col gap-1 p-8">
          {links.map(({ to, label }) => (
            <NavLink
              key={to} to={to}
              className={({ isActive }) =>
                `py-4 text-sm font-sans tracking-widest uppercase border-b border-brand-line
                 ${isActive ? 'text-brand-dark font-500' : 'text-brand-gray'}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/cart" className="py-4 text-sm font-sans tracking-widest uppercase text-brand-gray border-b border-brand-line flex items-center justify-between">
            Cart
            {cartCount > 0 && (
              <span className="bg-brand-dark text-white text-2xs px-2 py-0.5 rounded-full">{cartCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </>
  )
}
