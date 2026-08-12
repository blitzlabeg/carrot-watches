import { AccountDropdown } from "@/components/account-dropdown"
import { CartDropdown } from "@/components/cart"
import { PredictiveSearch } from "@/components/search/predictive-search"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { useCategories } from "@/lib/hooks/use-categories"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import * as NavigationMenu from "@radix-ui/react-navigation-menu"
import { Link, useLocation } from "@tanstack/react-router"
import { EllipsisHorizontal, ChevronDown } from "@medusajs/icons"
import { useTranslation } from "@/lib/i18n/context"
import { useTheme } from "@/lib/theme/context"
import { useState, useEffect } from "react"

export const Navbar = () => {
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)
  const baseHref = countryCode ? `/${countryCode}` : ""
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const { t, lang, toggleLanguage } = useTranslation()
  const { theme, toggleTheme } = useTheme()

  const { data: categories } = useCategories({
    fields: "id,name,handle,parent_category_id",
    queryParams: { parent_category_id: "null", limit: 20 },
  })

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsVisible(currentScrollY <= lastScrollY || currentScrollY < 50)
      setScrolled(currentScrollY > 20)
      setLastScrollY(currentScrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <div className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
      {/* Top bar */}
      <div className="bg-ink-0 text-neutral-300 text-xs">
        <div className="content-container flex items-center justify-between py-2">
          <span className="text-neutral-400">{t.topbar.slogan}</span>
          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="font-medium hover:text-white transition-colors flex items-center gap-1">
              {theme === "dark" ? (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
              {theme === "dark" ? "فاتح" : "داكن"}
            </button>
            <button onClick={toggleLanguage} className="font-medium hover:text-white transition-colors">
              {lang === "ar" ? "English" : "العربية"}
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className={`border-b transition-all duration-300 ${scrolled ? 'bg-surface-0/95 backdrop-blur-lg border-border-1 shadow-sm' : 'bg-surface-0 border-transparent'}`}>
        <nav className="content-container flex items-center justify-between h-[68px] gap-4">
          <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-ink-0 flex items-center justify-center">
              <span className="text-brand-400 font-black text-sm leading-none">C</span>
            </span>
            <span className="text-xl font-display font-black tracking-tight text-text-100">
              CARRO<span className="text-brand-600">T</span>
            </span>
          </Link>

          <NavigationMenu.Root className="hidden lg:flex flex-1 justify-center">
            <NavigationMenu.List className="flex items-center gap-1">
              <NavigationMenu.Item>
                <NavigationMenu.Link asChild>
                  <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors">
                    {t.nav.home}
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>

              <NavigationMenu.Item className="relative">
                <NavigationMenu.Trigger className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors flex items-center gap-1">
                  {t.nav.products} <ChevronDown className="w-3.5 h-3.5" />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-0 top-full mt-2 bg-surface-0 border border-border-1 shadow-xl rounded-2xl min-w-[240px] z-50 p-2">
                  <NavigationMenu.Link asChild>
                    <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="block px-4 py-2.5 text-sm font-semibold text-brand-600 hover:bg-surface-1 rounded-xl">
                      {t.nav.allProducts}
                    </Link>
                  </NavigationMenu.Link>
                  <div className="max-h-[380px] overflow-y-auto mt-1">
                    {categories?.map((cat) => (
                      <NavigationMenu.Link key={cat.id} asChild>
                        <Link to="/$countryCode/categories/$handle" params={{ countryCode: countryCode || "us", handle: cat.handle }} className="block px-4 py-2.5 text-sm text-text-300 hover:bg-surface-1 hover:text-text-100 rounded-xl transition-colors">
                          {cat.name}
                        </Link>
                      </NavigationMenu.Link>
                    ))}
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>

              {[
                { label: t.nav.about, href: "/about" },
                { label: t.nav.gallery, href: "/gallery" },
                { label: t.nav.contact, href: "/contact" },
              ].map((item) => (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild>
                    <a href={`${baseHref}${item.href}`} className="px-3.5 py-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors">
                      {item.label}
                    </a>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ))}
            </NavigationMenu.List>
          </NavigationMenu.Root>

          <div className="flex items-center gap-1 shrink-0">
            <PredictiveSearch />
            <AccountDropdown />
            <CartDropdown />
            <Drawer>
              <DrawerTrigger className="lg:hidden text-text-400 hover:text-text-100 p-2">
                <EllipsisHorizontal className="w-6 h-6" />
              </DrawerTrigger>
              <DrawerContent side="right">
                <DrawerHeader>
                  <DrawerTitle className="font-display font-black text-lg text-text-100">
                    CARRO<span className="text-brand-600">T</span>
                  </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col py-2">
                  <DrawerClose asChild>
                    <Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.home}</Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.products}</Link>
                  </DrawerClose>
                  {categories?.map((cat) => (
                    <DrawerClose key={cat.id} asChild>
                      <Link to="/$countryCode/categories/$handle" params={{ countryCode: countryCode || "us", handle: cat.handle }} className="px-10 py-2.5 text-sm text-text-400 hover:bg-surface-1">{cat.name}</Link>
                    </DrawerClose>
                  ))}
                  <DrawerClose asChild><a href={`${baseHref}/about`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.about}</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/gallery`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.gallery}</a></DrawerClose>
                  <DrawerClose asChild><a href={`${baseHref}/contact`} className="px-6 py-3.5 text-text-200 font-medium hover:bg-surface-1">{t.nav.contact}</a></DrawerClose>
                  <div className="px-6 py-3 border-t border-border-1 mt-2 flex items-center gap-4">
                    <button onClick={toggleLanguage} className="text-sm text-brand-600 font-medium">{lang === "ar" ? "English" : "العربية"}</button>
                    <button onClick={toggleTheme} className="text-sm text-text-400 font-medium">{theme === "dark" ? "Light" : "Dark"}</button>
                  </div>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </nav>
      </header>
    </div>
  )
}
