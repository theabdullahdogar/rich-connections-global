'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-[6%] h-20 border-b border-gold/[0.18] transition-all duration-300 ${
          scrolled
            ? 'bg-navy-darker/[0.97] shadow-[0_4px_32px_rgba(0,0,0,0.45)]'
            : 'bg-[rgba(20,30,56,0.82)]'
        }`}
        style={{ backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3.5 no-underline">
          <Image
            src="/logo.jpeg"
            alt="Rich Connections Global logo"
            width={52}
            height={52}
            className="object-contain rounded"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="font-playfair text-[1.05rem] font-bold text-gold tracking-[0.04em]">
              Rich Connections
            </span>
            <span className="text-[0.68rem] font-light text-white/55 tracking-[0.12em] uppercase">
              Global
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-9 list-none m-0 p-0">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="nav-link text-white/[0.78] text-[0.88rem] font-medium tracking-[0.08em] uppercase no-underline transition-colors duration-300 hover:text-gold"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="px-6 py-2.5 border-[1.5px] border-gold text-gold text-[0.88rem] font-semibold tracking-[0.1em] uppercase no-underline transition-all duration-300 hover:bg-gold hover:text-navy-darker"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle mobile menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-[26px] h-[2px] bg-gold rounded-sm transition-transform duration-300 origin-center ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-[26px] h-[2px] bg-gold rounded-sm transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-[26px] h-[2px] bg-gold rounded-sm transition-transform duration-300 origin-center ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden fixed top-20 left-0 right-0 z-[999] flex flex-col gap-6 px-[6%] py-7 border-b border-gold/20"
          style={{
            background: 'rgba(15,22,40,0.98)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          {[...navLinks, { label: 'Contact', href: '#contact' }].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={closeMenu}
              className="text-white/80 text-base font-medium tracking-[0.1em] uppercase no-underline pb-3.5 border-b border-white/[0.08] last:border-b-0 hover:text-gold transition-colors duration-300"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
