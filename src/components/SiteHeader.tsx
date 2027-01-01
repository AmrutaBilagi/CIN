import { useEffect, useState } from 'react'
import { Fingerprint, Menu, Moon, Sun, X } from 'lucide-react'
import type { Theme } from '../types/theme'

const links = [
  { label: 'Dashboard', href: '#home' },
  { label: 'CIN Validator', href: '#validator' },
  { label: 'LLPIN Validator', href: '#validator' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'CIN Guide', href: '#format-guide' },
  { label: 'About', href: '#about' },
]

interface SiteHeaderProps {
  theme: Theme
  onToggleTheme: () => void
}

export function SiteHeader({ theme, onToggleTheme }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('Dashboard')

  useEffect(() => {
    const sectionLabels = new Map([
      ['home', 'Dashboard'],
      ['validator', 'CIN Validator'],
      ['analytics', 'Analytics'],
      ['format-guide', 'CIN Guide'],
      ['about', 'About'],
    ])
    const sections = [...sectionLabels.keys()]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0]
        if (currentSection) {
          setActiveLink(sectionLabels.get(currentSection.target.id) ?? 'Dashboard')
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function followLink(label: string) {
    setActiveLink(label)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-4 sm:px-7">
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
          aria-label="CINwise home"
          onClick={() => followLink('Dashboard')}
        >
          <span className="grid size-10 place-items-center rounded-[14px] bg-gradient-to-br from-blue-600 via-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20">
            <Fingerprint size={22} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-bold tracking-[-0.04em] text-slate-950">
              CIN<span className="text-blue-600">wise</span>
            </span>
            <span className="mt-0.5 hidden text-[9px] font-semibold tracking-[0.12em] text-slate-500 min-[400px]:block">
              CORPORATE IDENTITY INTELLIGENCE
            </span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => {
            const active = activeLink === link.label
            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => followLink(link.label)}
                className={`relative rounded-xl px-2.5 py-2 text-[11px] font-semibold transition-colors after:absolute after:inset-x-3 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-blue-500 after:to-violet-500 after:transition-transform ${
                  active
                    ? 'text-blue-700 after:scale-x-100'
                    : 'text-slate-500 after:scale-x-0 hover:bg-slate-50 hover:text-slate-900 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <a
          href="#validator"
          onClick={() => followLink('CIN Validator')}
          className="hidden min-h-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 xl:inline-flex"
        >
          Start validating
        </a>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 xl:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-4 py-3 shadow-xl shadow-slate-900/5 xl:hidden"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col">
            {links.map((link) => {
              const active = activeLink === link.label
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => followLink(link.label)}
                  className={`rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href="#validator"
              onClick={() => followLink('CIN Validator')}
              className="mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-center text-sm font-bold text-white shadow-md shadow-blue-600/15"
            >
              Start validating
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
