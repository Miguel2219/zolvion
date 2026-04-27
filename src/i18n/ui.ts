/**
 * Zolvion — i18n utilities
 * -------------------------------------------------------------
 * Centralized translation helper. Every component receives the
 * active locale via Astro.currentLocale and uses t(lang) to pull
 * the full dictionary for that language.
 *
 * To add a new language:
 *   1. Create src/i18n/<lang>/common.json
 *   2. Register the code in `languages` and `dictionaries` below
 *   3. Add the locale to astro.config.mjs → i18n.locales
 *   4. Create src/pages/<lang>/index.astro (mirror of existing page)
 */

import esCommon from './es/common.json';
import enCommon from './en/common.json';

export const defaultLang = 'es' as const;
export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

const dictionaries: Record<Lang, typeof esCommon> = {
  es: esCommon,
  en: enCommon,
};

/**
 * Normalize an arbitrary lang string into a supported Lang.
 * Falls back to the default language if unsupported/undefined.
 */
export function getLang(lang: string | undefined): Lang {
  if (lang && lang in languages) return lang as Lang;
  return defaultLang;
}

/**
 * Get the full translation dictionary for a language.
 * Use in components: `const tt = t(lang); tt.hero.title`
 */
export function t(lang: string | undefined) {
  return dictionaries[getLang(lang)];
}

/**
 * Build a language-aware path.
 * ES (default) has no prefix: "/", "/#services"
 * EN has /en prefix: "/en/", "/en/#services"
 */
export function localizedPath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  // avoid duplicate slashes if path is just "/"
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/**
 * Given the current URL pathname, return the equivalent path in
 * the target language. Used by the LanguageSwitcher.
 */
export function switchLangPath(pathname: string, target: Lang): string {
  // strip any existing lang prefix
  const stripped = pathname.replace(/^\/(es|en)(\/|$)/, '/');
  return localizedPath(target, stripped);
}
