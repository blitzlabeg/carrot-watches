import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

type Theme = "light" | "dark"

interface ThemeContextType { theme: Theme; toggleTheme: () => void; setTheme: (t: Theme) => void }

const ThemeContext = createContext<ThemeContextType | null>(null)

function getInitialTheme(): Theme {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("carrot-theme") as Theme | null
    if (stored === "light" || stored === "dark") return stored
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark"
  }
  return "light"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme)

  const applyTheme = useCallback((t: Theme) => {
    const root = document.documentElement
    if (t === "dark") root.classList.add("dark")
    else root.classList.remove("dark")
    localStorage.setItem("carrot-theme", t)
  }, [])

  const setTheme = useCallback((t: Theme) => { setThemeState(t); applyTheme(t) }, [applyTheme])
  const toggleTheme = useCallback(() => { setTheme(theme === "dark" ? "light" : "dark") }, [theme, setTheme])

  useEffect(() => { applyTheme(theme) }, [theme, applyTheme])

  return <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
