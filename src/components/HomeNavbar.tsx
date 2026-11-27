'use client'

import Link from 'next/link'
import { useState } from 'react'
import { localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'
import { LanguageSwitch } from '@/components/LanguageSwitch'

export function HomeNavbar({ lang }: { lang: Lang }) {
  const [isOpen, setIsOpen] = useState(false)
  const t = getContent(lang).nav

  return (
    <div className="relative z-10">
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold">Sarisari-Bench</span>
        <div className="flex-1 h-px bg-white/50 mx-6 hidden md:block"></div>
        <nav className="hidden md:flex items-center space-x-6">
          <Link href={localePath(lang, '/leaderboard')} className="hover:underline">{t.leaderboard}</Link>
          <Link href={localePath(lang, '/models')} className="hover:underline">{t.models}</Link>
          <Link href={localePath(lang, '/runs')} className="hover:underline">{t.runs}</Link>
          <LanguageSwitch lang={lang} tone="dark" />
        </nav>
        <div className="md:hidden flex items-center gap-3">
          <LanguageSwitch lang={lang} tone="dark" />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg hover:bg-white/20 cursor-pointer"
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

      {isOpen && (
        <div className="md:hidden mt-4 bg-black/30 rounded-lg backdrop-blur-sm">
          <Link
            href={localePath(lang, '/leaderboard')}
            className="block px-4 py-3 hover:bg-white/10 rounded-t-lg"
            onClick={() => setIsOpen(false)}
          >
            {t.leaderboard}
          </Link>
          <Link
            href={localePath(lang, '/models')}
            className="block px-4 py-3 hover:bg-white/10"
            onClick={() => setIsOpen(false)}
          >
            {t.models}
          </Link>
          <Link
            href={localePath(lang, '/runs')}
            className="block px-4 py-3 hover:bg-white/10 rounded-b-lg"
            onClick={() => setIsOpen(false)}
          >
            {t.runs}
          </Link>
        </div>
      )}
    </div>
  )
}
