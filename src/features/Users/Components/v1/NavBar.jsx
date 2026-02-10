import { useMemo, useState } from 'react'
import { NavLink } from 'react-router'

const navLinks = [
  { label: 'New Arrivals', href: '#' },
  { label: 'Women', href: '#women' },
  { label: 'Men', href: '#men' },
  { label: 'Kids', href: '#kids', badge: 'Hot' },
  { label: 'Accessories', href: '#accessories' },
]

const actionIcons = [
  { name: 'Account', href: '#account', icon: UserIcon },
  { name: 'Wishlist', href: '#wishlist', icon: HeartIcon },
  { name: 'Cart', href: '/cart', icon: CartIcon, badge: '2' },
]

function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isLogin , setIsLogin] = useState(false)

  const announcement = useMemo(
    () => ({
      message: 'Free worldwide shipping over $120 & hassle-free returns.',
      cta: { label: 'Shop now', href: '#shop-now' },
    }),
    [],
  )

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-slate-200">
      
 
      <div className="bg-[#e11d48] text-white">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between text-sm">
          <p className="truncate font-medium">{announcement.message}</p>
          <NavLink
            to={announcement.cta.href}
            className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold hover:bg-white/30 transition"
          >
            {announcement.cta.label}
          </NavLink>
        </div>
      </div>

      {/* ---------- MAIN NAV ---------- */}
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between gap-6">

        {/* ===== PART 1: LOGO ===== */}
        <NavLink to="/" className="flex items-center gap-3 shrink-0">
          <span className="size-10 rounded-full bg-gradient-to-r from-rose-500 to-indigo-500 text-white flex items-center justify-center font-bold">
            S
          </span>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-widest text-slate-500">
              suraj
            </p>
            <p className="text-lg font-bold text-slate-900">
              Boutique
            </p>
          </div>
        </NavLink>

        {/* ===== PART 2: SEARCH INPUT ===== */}
        <div className="hidden md:flex flex-1 justify-center">
          <div className="relative w-[80%]">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 pl-10 pr-4 rounded-full border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <svg className="size-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
          </div>
        </div>

        {/* ===== PART 3: ICONS ===== */}
        <div className="flex items-center gap-2">
          {isLogin  ? (
            actionIcons.map(({ name, href, icon: Icon, badge }) => (
            <NavLink
              key={name}
              to={href}
              className="relative size-10 rounded-full flex items-center justify-center hover:bg-rose-50 hover:text-rose-500 transition"
            >
              <Icon />
              {badge && (
                <span className="absolute -top-1 -right-1 min-w-[1.25rem] rounded-full bg-rose-500 px-1 text-xs text-white text-center">
                  {badge}
                </span>
              )}
            </NavLink>
          ))):(
            <NavLink
              to="/login"
              className=" rounded-full px-4 py-2 bg-gradient-to-r from-rose-500 to-indigo-500 text-white flex items-center justify-center font-bold hover:from-rose-600 hover:to-indigo-600 transition"
            >
              Login
            </NavLink>
          )}
        

          {/* Mobile Toggle */}
          <button
            className="md:hidden ml-1 size-10 rounded-full border border-slate-300 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* ---------- MOBILE MENU ---------- */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white px-4 py-6 space-y-4">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="block rounded-xl px-4 py-3 bg-slate-50 hover:bg-slate-100"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default NavBar

/* ---------- ICONS ---------- */
function SearchIcon() {
  return (
    <svg className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  )
}

function UserIcon() { 
  return (
    <svg className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 0 12 21a8.966 8.966 0 0 0-5.982-2.275" />
    </svg>
  )
}


function HeartIcon() {
  return (
    <svg className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="m3.2 10.6 7.45 10a1 1 0 0 0 1.7 0l7.45-10a5.5 5.5 0 0 0-8.6-6.86 5.5 5.5 0 0 0-8.6 6.86Z" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 12.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  )
}
