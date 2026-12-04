import { en, type Dict, type Rich } from './en'
import { id } from './id'

export type { Dict, Rich }
export const LANGS = ['id', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'id'
export const LANG_COOKIE = 'elstwick_lang'

export const DICTS: Record<Lang, Dict> = { id, en }
export const t = (lang: Lang): Dict => DICTS[lang]

export const isLang = (v: unknown): v is Lang => v === 'id' || v === 'en'

/** Logical page path ("/about") → localized URL path ("/about" or "/en/about"). */
export const localePath = (lang: Lang, path: string): string => {
  const p = path.startsWith('/') ? path : `/${path}`
  if (lang === DEFAULT_LANG) return p
  return p === '/' ? '/en' : `/en${p}`
}

/** Localized URL path → { lang, logical path }. */
export const parsePath = (urlPath: string): { lang: Lang; path: string } => {
  if (urlPath === '/en' || urlPath === '/en/') return { lang: 'en', path: '/' }
  if (urlPath.startsWith('/en/')) return { lang: 'en', path: urlPath.slice(3) }
  return { lang: 'id', path: urlPath }
}

export const HTML_LANG: Record<Lang, string> = { id: 'id', en: 'en' }
export const OG_LOCALE: Record<Lang, string> = { id: 'id_ID', en: 'en_US' }
