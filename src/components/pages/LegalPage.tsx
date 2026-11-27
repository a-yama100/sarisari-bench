import Link from 'next/link'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'
import { CONTACT_URL, getLegal, type LegalPara } from '@/lib/legal'

// プライバシーポリシーと利用規約のページ（同じ形の2ページ）
export function LegalPage({ lang, kind }: { lang: Lang; kind: 'privacy' | 'terms' }) {
  const content = getContent(lang)
  const t = content.legal
  const sections = getLegal(kind, lang)
  const other = kind === 'privacy'
    ? { href: '/terms', label: t.viewTerms }
    : { href: '/privacy', label: t.viewPrivacy }

  const renderPara = (para: LegalPara, key: number) => {
    if (typeof para === 'string') {
      return <p key={key} className="text-gray-700 leading-relaxed">{para}</p>
    }
    return (
      <p key={key} className="text-gray-700 leading-relaxed">
        {para.pre}<a href={CONTACT_URL} className="text-blue-600 hover:underline">{t.contactForm}</a>{para.post}
      </p>
    )
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col">
      <Navbar lang={lang} />
      <div className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-3xl">
          <div className="mb-6">
            <Link href={localePath(lang, '/')} className="text-blue-600 hover:underline text-sm">
              {t.back}
            </Link>
          </div>

          <h1 className="text-3xl font-bold mb-8">{kind === 'privacy' ? content.h1.privacy : content.h1.terms}</h1>

          <div className="prose prose-gray max-w-none space-y-6">
            <p className="text-sm text-gray-500">{t.lastUpdated}</p>

            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-semibold mt-8 mb-4">{section.title}</h2>
                {section.intro && (
                  <p className="text-gray-700 leading-relaxed mb-4">{section.intro}</p>
                )}
                {section.items?.map((item, i) => (
                  <p key={i} className="text-gray-700 leading-relaxed">
                    {lang === 'ja' ? '・' + item : item}
                  </p>
                ))}
                {section.body?.map((para, i) => renderPara(para, i))}
              </section>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-gray-200">
            <Link href={localePath(lang, other.href)} className="text-blue-600 hover:underline text-sm">
              {other.label}
            </Link>
          </div>
        </div>
      </div>
      <Footer lang={lang} />
    </main>
  )
}
