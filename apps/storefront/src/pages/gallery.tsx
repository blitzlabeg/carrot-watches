import { useTranslation } from "@/lib/i18n/context"

const Gallery = () => {
  const { t } = useTranslation()

  // Placeholder watch images — replace with real product photos from admin
  const images = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1518131672697-613becd4fab5?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1495856458515-0637185db551?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&h=600&fit=crop",
  ]

  return (
    <div className="min-h-screen pt-[104px] bg-surface-0">
      <section className="bg-ink-0 text-white py-16">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">{t.gallery.title}</h1>
          <p className="text-neutral-400 mt-2">{t.gallery.subtitle}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="content-container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((src, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-border-1 group hover:shadow-xl transition-all">
                <img src={src} alt={`Watch ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery
