import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"
import en from "./en.json"
import ar from "./ar.json"

export type Language = "en" | "ar"
type TranslationDict = typeof en

const translations: Record<Language, TranslationDict> = { en, ar }

interface LanguageContextType {
  lang: Language
  dir: "ltr" | "rtl"
  t: TranslationDict
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

function getInitialLang(): Language {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("carrot-lang") as Language | null
    if (stored === "en" || stored === "ar") return stored
  }
  return "ar"
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(getInitialLang)

  const setLanguage = useCallback((l: Language) => {
    setLang(l)
    localStorage.setItem("carrot-lang", l)
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = l
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguage(lang === "en" ? "ar" : "en")
  }, [lang, setLanguage])

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, dir: lang === "ar" ? "rtl" : "ltr", t: translations[lang], setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useTranslation must be used within LanguageProvider")
  return ctx
}
