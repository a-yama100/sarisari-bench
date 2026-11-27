'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { basePath, localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'
import { LanguageSwitch } from '@/components/LanguageSwitch'

export function Navbar({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/'
  const [isOpen, setIsOpen] = useState(false)
  const t = getContent(lang).nav
  const current = basePath(pathname)

  const isActive = (path: string) => {
    if (path === '/') return current === '/'
    return current.startsWith(path)
  }

  const linkClass = (path: string) => {
    const base = 'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200'
    if (isActive(path)) {
      return `${base} bg-emerald-500 text-white shadow-md`
    }
    return `${base} text-gray-600 hover:bg-gray-100 hover:text-gray-900`
  }

  const mobileLinkClass = (path: string) => {
    const base = 'block px-4 py-3 text-sm font-medium transition-all duration-200'
    if (isActive(path)) {
      return `${base} bg-emerald-500 text-white`
    }
    return `${base} text-gray-600 hover:bg-gray-100`
  }

  const links = [
    { path: '/', label: t.home },
    { path: '/leaderboard', label: t.leaderboard },
    { path: '/models', label: t.models },
    { path: '/runs', label: t.runs },
  ]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href={localePath(lang, '/')} className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-white font-bold text-sm">SB</span>
            </div>
            <span className="font-bold text-lg text-gray-800 group-hover:text-emerald-600 transition-colors hidden sm:inline">
              Sarisari-Bench
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            {links.map((l) => (
              <Link key={l.path} href={localePath(lang, l.path)} className={linkClass(l.path)}>
                {l.label}
              </Link>
            ))}
            <div className="pl-4">
              <LanguageSwitch lang={lang} />
            </div>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <LanguageSwitch lang={lang} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          {links.map((l) => (
            <Link
              key={l.path}
              href={localePath(lang, l.path)}
              className={mobileLinkClass(l.path)}
              onClick={() => setIsOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
