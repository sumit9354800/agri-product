/**
 * i18n scaffold. The site ships in English only. To add Arabic later:
 *  1. add "ar" to `locales` below,
 *  2. create lib/i18n/dictionaries/ar.ts with the same keys as en.ts,
 *  3. move pages under app/[lang]/ and pass `lang` to getDictionary().
 * `dir` is already applied to <html>, and layouts use logical CSS
 * (start/end) where it matters, so RTL needs little extra work.
 */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number] | "ar";
export const defaultLocale: Locale = "en";
export const rtlLocales: Locale[] = ["ar"];
export const localeDir = (l: Locale) => (rtlLocales.includes(l) ? "rtl" : "ltr");
