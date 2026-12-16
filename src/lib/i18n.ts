
import es from "../../messages/es.json";
import en from "../../messages/en.json";
import type { BrandsContent } from "@/components/home/Brands/types";
import type { AlcortaExclusiveContent } from "@/components/home/AlcortaExclusive";

export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

const dictionaries = {
  es,
  en,
};

export type Dictionary = typeof es;

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
