import ErrorBoundary from "@/components/error-boundary"
import Footer from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { CartProvider } from "@/lib/context/cart"
import { ToastProvider } from "@/lib/context/toast-context"
import { LanguageProvider } from "@/lib/i18n/context"
import { ThemeProvider } from "@/lib/theme/context"
import { Outlet } from "@tanstack/react-router"

const Layout = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ToastProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-surface-0 text-text-100">
              <Navbar />

              <main className="relative flex-1 z-0">
                <ErrorBoundary>
                  <Outlet />
                </ErrorBoundary>
              </main>

              <Footer />
            </div>
          </CartProvider>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default Layout
