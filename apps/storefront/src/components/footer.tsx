import CountrySelect from "@/components/country-select"
import { useRegions } from "@/lib/hooks/use-regions"
import { getCountryCodeFromPath } from "@/lib/utils/region"
import { useTranslation } from "@/lib/i18n/context"
import { Link, useLocation } from "@tanstack/react-router"

const Footer = () => {
  const location = useLocation()
  const countryCode = getCountryCodeFromPath(location.pathname)
  const baseHref = countryCode ? `/${countryCode}` : ""
  const { t } = useTranslation()
  const { data: regions } = useRegions({ fields: "id, currency_code, *countries" })

  return (
    <footer className="bg-ink-0 text-neutral-300">
      <div className="content-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-5">
            <Link to={baseHref || "/"} className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                <span className="text-brand-400 font-black text-sm leading-none">C</span>
              </span>
              <span className="text-xl font-display font-black text-white">CARRO<span className="text-brand-400">T</span></span>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed">{t.footer.description}</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">{t.footer.quickLinks}</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/$countryCode" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">{t.nav.products}</Link></li>
              <li><a href={`${baseHref}/about`} className="text-neutral-400 hover:text-white transition-colors">{t.nav.about}</a></li>
              <li><a href={`${baseHref}/gallery`} className="text-neutral-400 hover:text-white transition-colors">{t.nav.gallery}</a></li>
              <li><a href={`${baseHref}/contact`} className="text-neutral-400 hover:text-white transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">{t.footer.collections}</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">{t.nav.men}</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">{t.nav.women}</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">{t.nav.smart}</Link></li>
              <li><Link to="/$countryCode/store" params={{ countryCode: countryCode || "us" }} className="text-neutral-400 hover:text-white transition-colors">{t.nav.accessories}</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">{t.footer.contact}</h3>
            <div className="space-y-3 text-sm">
              <p className="text-neutral-400">{t.contact.hoursValue}</p>
              <div>
                <p className="text-neutral-500 text-xs mb-1.5">Region</p>
                <CountrySelect regions={regions ?? []} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="content-container py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <span>© {new Date().getFullYear()} CARROT. {t.footer.rights}</span>
          <div className="flex gap-5">
            <a href={`${baseHref}/privacy`} className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href={`${baseHref}/terms`} className="hover:text-white transition-colors">{t.footer.terms}</a>
            <a href={`${baseHref}/shipping`} className="hover:text-white transition-colors">{t.footer.shipping}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
