import { useLoaderData, Link } from "@tanstack/react-router"
import { useProducts } from "@/lib/hooks/use-products"
import { useCategories } from "@/lib/hooks/use-categories"
import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"

const Home = () => {
  const { region } = useLoaderData({ from: "/$countryCode/" })
  const { t } = useTranslation()
  const cc = region?.countries?.[0]?.iso_2 || "eg"

  const { data: categories } = useCategories({
    fields: "id,name,handle",
    queryParams: { parent_category_id: "null", limit: 8 },
  })

  const { data: productsData } = useProducts({
    region_id: region?.id,
    query_params: { limit: 8, fields: "id,title,handle,thumbnail,*variants,*variants.calculated_price" },
  })

  const products = productsData?.pages?.[0]?.products || []

  return (
    <div className="flex flex-col bg-surface-0">
      {/* ===== HERO ===== */}
      <section className="bg-gradient-to-b from-orange-50 to-white">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <div>
            <span className="inline-block text-sm font-semibold text-orange-600 bg-orange-100 px-4 py-1.5 rounded-full mb-6">
              {t.hero.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-100 leading-[1.1]">
              {t.hero.title1}{' '}
              <span className="text-orange-500">{t.hero.title2}</span>{' '}
              {t.hero.title3}
            </h1>
            <p className="mt-6 text-lg text-text-400 max-w-lg leading-relaxed">
              {t.hero.description}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/$countryCode/store"
                params={{ countryCode: cc }}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-lg shadow-orange-500/25"
              >
                {t.hero.cta1} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </Link>
              <Link
                to="/$countryCode/store"
                params={{ countryCode: cc }}
                className="inline-flex items-center justify-center gap-2 border border-border-2 hover:border-orange-300 hover:text-orange-600 text-text-300 px-8 py-4 rounded-full font-semibold transition-colors"
              >
                {t.hero.cta2}
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-8">
              {[["+500", t.hero.stat1], ["+1000", t.hero.stat2], ["12", t.hero.stat3]].map(([v, l]) => (
                <div key={l}>
                  <div className="text-2xl font-bold text-text-100">{v}</div>
                  <div className="text-sm text-text-500 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="hidden lg:flex justify-center">
            <div className="w-[420px] h-[420px] rounded-full bg-orange-100 flex items-center justify-center">
              <span className="text-[180px]">⌚</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      {categories && categories.length > 0 && (
        <section className="py-16 bg-surface-0">
          <div className="content-container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-text-100">{t.home.categoriesTitle1} {t.home.categoriesTitle2}</h2>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="text-sm font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1">
                {t.home.viewAll} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to="/$countryCode/categories/$handle"
                  params={{ countryCode: cc, handle: cat.handle }}
                  className="group flex flex-col items-center gap-3 p-8 rounded-2xl border border-border-1 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5 transition-all text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-surface-1 group-hover:bg-orange-50 flex items-center justify-center text-3xl transition-colors">
                    ⌚
                  </div>
                  <span className="text-sm font-semibold text-text-200 group-hover:text-orange-600 transition-colors">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== PRODUCTS ===== */}
      {products.length > 0 && (
        <section className="py-16 bg-surface-1">
          <div className="content-container">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-text-100">{t.home.productsTitle}</h2>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="text-sm font-semibold text-orange-500 hover:text-orange-600 flex items-center gap-1">
                {t.home.allProducts} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product: any) => (
                <Link
                  key={product.id}
                  to="/$countryCode/products/$handle"
                  params={{ countryCode: cc, handle: product.handle }}
                  className="group bg-surface-0 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-neutral-200/50 transition-all"
                >
                  <div className="aspect-square bg-surface-2 overflow-hidden flex items-center justify-center">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    ) : (
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-500">⌚</span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-text-100 text-sm leading-snug group-hover:text-orange-600 transition-colors">{product.title}</h3>
                    {product.variants?.[0]?.calculated_price && (
                      <p className="mt-1.5 text-orange-500 font-bold">
                        {product.variants[0].calculated_price.calculated_amount.toLocaleString("ar-EG")} ج.م
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== WHY US ===== */}
      <section className="py-16 bg-surface-0">
        <div className="content-container">
          <h2 className="text-3xl font-bold text-text-100 mb-10 text-center">{t.home.whyTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: "✅", title: t.home.why1.title, desc: t.home.why1.desc },
              { icon: "🚚", title: t.home.why2.title, desc: t.home.why2.desc },
              { icon: "↩️", title: t.home.why3.title, desc: t.home.why3.desc },
              { icon: "💰", title: t.home.why4.title, desc: t.home.why4.desc },
            ].map((f) => (
              <div key={f.title} className="text-center p-6">
                <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center text-2xl mx-auto mb-4">{f.icon}</div>
                <h3 className="font-semibold text-text-100 mb-2">{f.title}</h3>
                <p className="text-sm text-text-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-16 bg-orange-500">
        <div className="content-container flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <div>
            <h2 className="text-3xl font-bold text-white">{t.home.ctaTitle}</h2>
            <p className="text-orange-100 mt-2">{t.home.ctaDesc}</p>
          </div>
          <Link to="/$countryCode/store" params={{ countryCode: cc }} className="inline-flex items-center gap-2 bg-surface-0 text-orange-600 px-8 py-4 rounded-full font-semibold hover:bg-orange-50 transition-colors">
            {t.hero.cta1} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
