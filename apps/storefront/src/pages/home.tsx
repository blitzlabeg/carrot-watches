import { useLoaderData, Link } from "@tanstack/react-router"
import { useProducts } from "@/lib/hooks/use-products"
import { useCategories } from "@/lib/hooks/use-categories"
import { useTranslation } from "@/lib/i18n/context"
import { ArrowRight } from "@medusajs/icons"

const brands = ["CASIO", "SEIKO", "CITIZEN", "FOSSIL", "TIMEX", "APPLE", "G-SHOCK", "ORIENT"]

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
      {/* ============ HERO ============ */}
      <section className="relative bg-ink-0 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-500/20 blur-[120px]" />

        <div className="content-container relative z-10 pt-40 pb-20 md:pt-48 md:pb-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 mb-10">
              <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-300">{t.hero.badge}</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black leading-[0.95] tracking-tight">
              {t.hero.title1}
              <br />
              <span className="text-brand-400">{t.hero.title2}</span>
              <br />
              <span className="text-neutral-500">{t.hero.title3}</span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-neutral-400 max-w-xl leading-relaxed">
              {t.hero.description}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="group inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white px-9 py-4 rounded-full font-semibold transition-all">
                {t.hero.cta1} <ArrowRight className="w-5 h-5 rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="inline-flex items-center justify-center gap-2 border border-neutral-700 hover:border-neutral-500 text-white px-9 py-4 rounded-full font-semibold transition-colors">
                {t.hero.cta2}
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-3 max-w-2xl gap-6 border-t border-neutral-800 pt-8">
            {[["+500", t.hero.stat1], ["+1000", t.hero.stat2], ["12", t.hero.stat3]].map(([v, l]) => (
              <div key={l}>
                <div className="font-mono text-3xl md:text-4xl font-bold text-white">{v}</div>
                <div className="text-sm text-neutral-500 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-neutral-800 bg-ink-1 py-6 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee" style={{ width: 'max-content' }}>
            {[...brands, ...brands].map((b, i) => (
              <span key={i} className="mx-8 font-display text-xl font-bold text-neutral-600 hover:text-neutral-300 transition-colors">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      {categories && categories.length > 0 && (
        <section className="py-24 bg-surface-0">
          <div className="content-container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-600 mb-3 block">{t.home.categoriesLabel}</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-text-100 tracking-tight">
                  {t.home.categoriesTitle1}<br />{t.home.categoriesTitle2}
                </h2>
              </div>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors">
                {t.home.viewAll} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((cat, i) => (
                <Link
                  key={cat.id}
                  to="/$countryCode/categories/$handle"
                  params={{ countryCode: cc, handle: cat.handle }}
                  className={`group relative rounded-2xl overflow-hidden border border-border-1 hover:border-ink-0 transition-all duration-300 ${
                    i === 0 ? 'lg:col-span-2 lg:row-span-2 bg-ink-0 text-white' : 'bg-surface-1'
                  }`}
                >
                  <div className={`p-7 ${i === 0 ? 'h-full flex flex-col justify-end min-h-[280px]' : ''}`}>
                    <span className={`font-mono text-xs ${i === 0 ? 'text-neutral-500' : 'text-text-400'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className={`mt-3 text-xl font-bold ${i === 0 ? 'text-2xl md:text-3xl text-white' : 'text-text-100 group-hover:text-brand-600 transition-colors'}`}>
                      {cat.name}
                    </h3>
                    {i === 0 && (
                      <span className="mt-4 inline-flex items-center gap-2 text-brand-400 font-medium">
                        {t.home.browse} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ FEATURED PRODUCTS (white boxes) ============ */}
      {products.length > 0 && (
        <section className="py-24 bg-surface-1 border-y border-border-1">
          <div className="content-container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-600 mb-3 block">{t.home.productsLabel}</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-text-100 tracking-tight">{t.home.productsTitle}</h2>
              </div>
              <Link to="/$countryCode/store" params={{ countryCode: cc }} className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-text-400 hover:text-text-100 transition-colors">
                {t.home.allProducts} <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {products.map((product: any) => (
                <Link
                  key={product.id}
                  to="/$countryCode/products/$handle"
                  params={{ countryCode: cc, handle: product.handle }}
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
                        {product.variants[0].calculated_price.calculated_amount.toLocaleString("ar-EG")} ج.م
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-text-100 leading-snug group-hover:text-brand-600 transition-colors">{product.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ WHY US ============ */}
      <section className="py-24 bg-surface-0">
        <div className="content-container">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-brand-600 mb-3 block">{t.home.whyLabel}</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-100 tracking-tight mb-14">{t.home.whyTitle}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-1 overflow-hidden rounded-2xl border border-border-1">
            {[t.home.why1, t.home.why2, t.home.why3, t.home.why4].map((f, i) => (
              <div key={i} className="bg-surface-0 p-8 hover:bg-ink-0 hover:text-white transition-colors duration-300 group">
                <span className="font-mono text-sm text-brand-600 group-hover:text-brand-400">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-text-400 group-hover:text-neutral-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="py-24 bg-ink-0 text-white relative overflow-hidden">
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-brand-500/10 blur-[100px]" />
        <div className="content-container relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight">{t.home.ctaTitle}</h2>
          <p className="mt-5 text-lg text-neutral-400 max-w-xl mx-auto">{t.home.ctaDesc}</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/$countryCode/store" params={{ countryCode: cc }} className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-white px-9 py-4 rounded-full font-semibold transition-all">
              {t.hero.cta1} <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </Link>
            <Link to="/$countryCode/contact" params={{ countryCode: cc }} className="inline-flex items-center gap-2 border border-neutral-700 hover:border-neutral-500 text-white px-9 py-4 rounded-full font-semibold transition-colors">
              {t.home.contactUs}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
