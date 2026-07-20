import { en, type Dictionary } from "./en";
import { pt } from "./pt";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export type { Dictionary };
export { locales, defaultLocale, isLocale, type Locale } from "./config";
