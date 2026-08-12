import { useLoaderData, Link } from "@tanstack/react-router"
import { useCategories } from "@/lib/hooks/use-categories"
import { useProducts } from "@/lib/hooks/use-products"
import { useTranslation } from "@/lib/i18n/context"
import { useState, useMemo } from "react"

const Store = () => {
  const { region } = useLoaderData({ from: "/$countryCode/store" })
  const countryCode = region?.countries?.[0]?.iso_2 || "eg"
  const { t, lang } = useTranslation()

  const [sortBy, setSortBy] = useState("featured")
  const [search, setSearch] = useState("")
  const [activeCat, setActiveCat] = useState<string | null>(null)

  const { data: categories } = useCategories({
    fields: "id,name,handle",
    queryParams: { parent_category_id: "null", limit: 50 },
  })

  const { data: productsData } = useProducts({
    region_id: region?.id,
    query_params: { limit: 100, fields: "id,title,handle,thumbnail,description,*variants,*variants.calculated_price,*categories" },
  })

  const products = productsData?.pages?.[0]?.products || []
  const locale = lang === "en" ? "en-EG" : "ar-EG"
  const currency = lang === "en" ? "EGP" : "ج.م"

  const filtered = useMemo(() => {
    let result = [...products]
    if (search) result = result.filter((p: any) => p.title.toLowerCase().includes(search.toLowerCase()))
    if (activeCat) result = result.filter((p: any) => p.categories?.some((c: any) => c.id === activeCat))
    if (sortBy === "price-asc") result.sort((a: any, b: any) => (a.variants?.[0]?.calculated_price?.calculated_amount || 0) - (b.variants?.[0]?.calculated_price?.calculated_amount || 0))
    else if (sortBy === "price-desc") result.sort((a: any, b: any) => (b.variants?.[0]?.calculated_price?.calculated_amount || 0) - (a.variants?.[0]?.calculated_price?.calculated_amount || 0))
    else if (sortBy === "newest") result.sort((a: any, b: any) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
    return result
  }, [products, search, sortBy, activeCat])

  return (
    <div className="min-h-screen pt-[104px] bg-surface-0">
      <section className="bg-ink-0 text-white py-14">
        <div className="content-container">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-400 mb-3 block">{t.store.catalog}</span>
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">{t.store.title}</h1>
          <p className="text-neutral-400 mt-2">{filtered.length} {t.store.count}</p>
        </div>
      </section>

      <div className="content-container py-10">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.store.search}
              className="w-full rounded-full border border-border-2 px-5 py-3 text-sm focus:outline-none focus:border-ink-0 focus:ring-1 focus:ring-ink-0/10 bg-surface-0 text-text-100 placeholder:text-text-400"
            />
          </div>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-full border border-border-2 px-5 py-3 text-sm focus:outline-none bg-surface-0 text-text-100">
            <option value="featured">{t.store.sortDefault}</option>
            <option value="newest">{t.store.sortNewest}</option>
            <option value="price-asc">{t.store.sortPriceAsc}</option>
            <option value="price-desc">{t.store.sortPriceDesc}</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          <button onClick={() => setActiveCat(null)} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${!activeCat ? "bg-ink-0 text-white" : "bg-surface-1 text-text-300 hover:bg-surface-2"}`}>
            {t.store.all}
          </button>
          {categories?.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCat(activeCat === cat.id ? null : cat.id)} className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${activeCat === cat.id ? "bg-ink-0 text-white" : "bg-surface-1 text-text-300 hover:bg-surface-2"}`}>
              {cat.name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-7xl mb-5">🔍</div>
            <p className="text-text-400">{t.store.empty}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((product: any) => (
              <Link
                key={product.id}
                to="/$countryCode/products/$handle"
                params={{ countryCode, handle: product.handle }}
                className="group bg-surface-0 rounded-2xl overflow-hidden border border-border-1 hover:border-ink-0 hover:shadow-xl hover:shadow-ink-0/5 transition-all duration-300"
              >
                <div className="aspect-square bg-surface-2 overflow-hidden flex items-center justify-center relative">
                  {product.thumbnail ? (
                    <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  ) : (
                    <span className="text-6xl group-hover:scale-110 transition-transform duration-500">⌚</span>
                  )}
                  {product.variants?.[0]?.calculated_price && (
                    <span className="absolute bottom-3 right-3 bg-ink-0 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      {product.variants[0].calculated_price.calculated_amount.toLocaleString(locale)} {currency}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-text-100 leading-snug group-hover:text-brand-600 transition-colors">{product.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Store
