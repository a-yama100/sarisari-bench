// 言語の切り替えに使う共通の部品（日本語はルート、英語は /en の下）
export type Lang = 'ja' | 'en'

export const SITE_URL = 'https://sarisari.phaiworks.com'

// 言語に合わせたパスを返す（例: ('en', '/models') → '/en/models'）
export function localePath(lang: Lang, path: string): string {
  const p = path.startsWith('/') ? path : '/' + path
  if (lang === 'ja') return p
  return p === '/' ? '/en' : '/en' + p
}

// パスから /en を外した、言語に依存しないパスを返す
export function basePath(pathname: string): string {
  if (pathname === '/en') return '/'
  if (pathname.startsWith('/en/')) return pathname.slice(3)
  return pathname
}

// 今のページの、もう一方の言語の同じパス
export function switchLangPath(pathname: string, toLang: Lang): string {
  return localePath(toLang, basePath(pathname || '/'))
}

export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ja'
}
