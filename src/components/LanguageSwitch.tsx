'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { switchLangPath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'

// 今のページの、もう一方の言語の同じパスへ移るリンク（「日本語」「English」）
export function LanguageSwitch({ lang, tone = 'light' }: { lang: Lang; tone?: 'light' | 'dark' }) {
  const pathname = usePathname() || '/'
  const t = getContent(lang).nav
  const active = tone === 'dark' ? 'font-bold underline' : 'font-bold text-emerald-600'
  const idle = tone === 'dark' ? 'opacity-80 hover:underline' : 'text-gray-500 hover:text-gray-900'

  return (
    <div className="flex items-center gap-2 text-sm" aria-label={t.switchLabel}>
      <Link
        href={switchLangPath(pathname, 'ja')}
        hrefLang="ja"
        lang="ja"
        className={lang === 'ja' ? active : idle}
        aria-current={lang === 'ja' ? 'page' : undefined}
      >
        {t.ja}
      </Link>
      <span className="opacity-50">|</span>
      <Link
        href={switchLangPath(pathname, 'en')}
        hrefLang="en"
        lang="en"
        className={lang === 'en' ? active : idle}
        aria-current={lang === 'en' ? 'page' : undefined}
      >
        {t.en}
      </Link>
    </div>
  )
}
