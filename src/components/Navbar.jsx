import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation();
  const NavLink = (to, label) => (
    <Link
      to={to}
      className={`px-3 py-2 rounded hover:bg-white/10 ${pathname === to ? 'underline' : ''}`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-brand-navy text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt='Corporate Express logo' className='h-12 w-auto' onError={(e)=>{e.currentTarget.src='/favicon.svg'}} />
          <div className="leading-tight">
            <div className="text-xl md:text-2xl font-semibold">Corporate Express</div>
            <div className="text-xs md:text-sm opacity-80">Business Formation — Your Fast Track to Incorporation</div>
          </div>
        </Link>
        <div className="flex items-center gap-1">
          {NavLink('/', 'Home')}
          {NavLink('/services', 'Services')}
          {NavLink('/pricing', 'Pricing')}
          {NavLink('/blog', 'Blog')}
          {NavLink('/contact', 'Contact')}
        </div>
      </div>
    </nav>
  );
}
