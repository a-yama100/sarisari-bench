import Link from 'next/link'
import { localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'

export function Footer({ lang }: { lang: Lang }) {
  const currentYear = new Date().getFullYear()
  const t = getContent(lang).footer
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-sm">
            © {currentYear} Sarisari-Bench. {t.rights}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 text-sm">
            <Link
              href={localePath(lang, '/privacy')}
              className="hover:text-white transition-colors"
            >
              {t.privacy}
            </Link>
            <Link
              href={localePath(lang, '/terms')}
              className="hover:text-white transition-colors"
            >
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
