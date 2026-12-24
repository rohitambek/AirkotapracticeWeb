import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import logoLight from '@/assets/brand/logo-light.webp'
import { APP_URL } from '@/lib/site'

const links = [
  ['NEET', '/exams/neet'],
  ['JEE Main', '/exams/jee-main'],
  ['MHT-CET', '/exams/mht-cet'],
  ['Features', '/features'],
  ['Pricing', '/pricing'],
  ['Free resources', '/resources'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  // On the home page the exam tabs sit right below, so the bar does not repeat them
  const barLinks = useLocation().pathname === '/' ? links.slice(3) : links

  return (
    <header
      className={`absolute inset-x-0 top-0 z-60 text-white ${open ? 'bg-night' : ''}`}
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="wrap flex items-center justify-between gap-6 py-5">
        <Link to="/" onClick={close} className="shrink-0">
          <img src={logoLight} alt="Air Kota Practice, home" width={446} height={144} className="h-11 w-auto md:h-14" />
        </Link>
        <nav aria-label="Main" className="hidden gap-7 text-[0.95rem] font-medium lg:flex">
          {barLinks.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `underline-offset-8 hover:text-white hover:underline ${isActive ? 'text-white underline decoration-amber decoration-2' : 'text-white/85'}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <a
            href={APP_URL}
            className="shrink-0 border-b-2 border-amber pb-0.5 text-[0.95rem] font-semibold hover:text-amber"
          >
            Start free
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="cursor-pointer py-2 font-semibold lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="wrap grid pb-8 lg:hidden">
          {[...links, ['About', '/about'], ['Contact', '/contact']].map(([label, to]) => (
            <NavLink key={to} to={to} onClick={close} className="border-t border-white/20 py-3.5 text-lg font-medium">
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
