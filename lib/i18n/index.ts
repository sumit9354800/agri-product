import en, { type Dictionary } from "./dictionaries/en";
import { defaultLocale, type Locale } from "./config";

const dictionaries: Partial<Record<Locale, Dictionary>> = { en };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? en;
}
export const t = getDictionary();
