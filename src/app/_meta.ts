import type { Metadata } from 'next'
import { SITE_URL, localePath, type Lang } from '@/lib/i18n'
import { getContent } from '@/lib/content'

export type PageKey = 'home' | 'leaderboard' | 'models' | 'modelDetail' | 'runs' | 'runDetail' | 'privacy' | 'terms'

const OG_IMAGE = SITE_URL + '/images/hero.jpg'

// 両方の言語の root layout に共通の設定
export function layoutMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: 'Sarisari-Bench',
      template: '%s | Sarisari-Bench',
    },
    keywords: ['AI benchmark', 'LLM evaluation', 'sari-sari store', 'Philippines', 'agent benchmark', 'business simulation', 'GPT', 'Claude', 'Gemini', 'AI decision-making', 'store management simulation', 'LLM agent'],
    authors: [{ name: 'Sarisari-Bench Team' }],
    icons: {
      icon: '/favicon.svg',
    },
  }
}

// 各ページの題名・説明・正規の URL・言語の対応（hreflang）・SNS の画像
// path は言語に依存しないパス（例: '/models/abc'）
export function pageMetadata(lang: Lang, key: PageKey, path: string): Metadata {
  const m = getContent(lang).meta
  const isHome = key === 'home'
  const page = isHome ? null : m[key]
  const title = isHome ? m.homeTitle : page!.title
  const description = (page && page.description) || m.homeDescription
  const ogTitle = isHome ? m.ogTitle : page!.title + ' | Sarisari-Bench'
  const ogDescription = isHome ? m.ogDescription : description
  const self = localePath(lang, path)
  const jaUrl = localePath('ja', path)
  const enUrl = localePath('en', path)

  return {
    title: isHome ? { absolute: title } : title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: self,
      languages: { ja: jaUrl, en: enUrl, 'x-default': jaUrl },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: SITE_URL + (self === '/' ? '/' : self),
      siteName: 'Sarisari-Bench',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: m.ogAlt }],
      locale: lang === 'ja' ? 'ja_JP' : 'en_US',
      alternateLocale: lang === 'ja' ? ['en_US'] : ['ja_JP'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: isHome && lang === 'en'
        ? 'Evaluate AI models managing a Philippine sari-sari store over 30 days.'
        : ogDescription,
      images: [OG_IMAGE],
    },
  }
}
