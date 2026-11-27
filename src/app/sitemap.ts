import type { MetadataRoute } from 'next'
import { SITE_URL, localePath } from '@/lib/i18n'

// 検索エンジン向けのページ一覧（/sitemap.xml）。日本語（ルート）と英語（/en）を対にする
const PAGES: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly'; priority: number }[] = [
  { path: '/', changeFrequency: 'daily', priority: 1.0 },
  { path: '/leaderboard', changeFrequency: 'daily', priority: 0.9 },
  { path: '/models', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/runs', changeFrequency: 'daily', priority: 0.8 },
  { path: '/privacy', changeFrequency: 'monthly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'monthly', priority: 0.3 },
]

const url = (p: string) => SITE_URL + (p === '/' ? '/' : p)

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
    const languages = {
      ja: url(localePath('ja', path)),
      en: url(localePath('en', path)),
      'x-default': url(localePath('ja', path)),
    }
    return [
      { url: languages.ja, changeFrequency, priority, alternates: { languages } },
      { url: languages.en, changeFrequency, priority, alternates: { languages } },
    ]
  })
}
