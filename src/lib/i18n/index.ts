import { enDictionary } from "./en";
import { idDictionary } from "./id";
import type { Dictionary, Locale } from "./types";

export type { Dictionary, Locale };

export function getDictionary(locale: Locale): Dictionary {
  return locale === "en" ? enDictionary : idDictionary;
}

export function localizedPath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "id") {
    return clean;
  }
  return clean === "/" ? "/en" : `/en${clean}`;
}
