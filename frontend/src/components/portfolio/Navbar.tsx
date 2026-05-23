'use client'
import { useState, useEffect } from 'react'
import type { Profile, SiteSettings } from '@/types'

interface NavProps { profile: Profile; settings: SiteSettings }

const links = ['About', 'Skills', 'Projects', 'Services', 'Contact']

export function Navbar({ profile, settings }: NavProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${
        scrolled ? 'bg-[#04040a]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div
        className="font-syne font-extrabold text-sm"
        style={{ background: 'linear-gradient(120deg,#fff,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        sys.engineer
      </div>

      <ul className="hidden md:flex items-center gap-7">
        {links.map(link => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="text-[#8f96a8] hover:text-white text-xs font-medium tracking-widest uppercase transition-colors duration-200"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      {settings.show_hire_btn && (
        <a
          href="#contact"
          className="text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-200 hover:opacity-85 hover:scale-105"
          style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', boxShadow: '0 0 20px rgba(99,102,241,.25)' }}
        >
          {settings.available_for_work ? 'Available →' : 'Contact Me'}
        </a>
      )}
    </nav>
  )
}
