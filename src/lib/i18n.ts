import { useRouter } from "next/router";
import pt from "@/locales/pt.json";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

export const dictionaries = { pt, en, es } as const;

export type Locale = keyof typeof dictionaries;

export const locales: Locale[] = ["pt", "en", "es"];

export function useTranslation() {
  const router = useRouter();
  const locale = (router.locale as Locale) || "pt";

  return {
    locale,
    t: dictionaries[locale],
  };
}
