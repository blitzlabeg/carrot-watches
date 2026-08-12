import { useTranslation } from "@/lib/i18n/context"

const About = () => {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen pt-[104px] bg-surface-0">
      <section className="bg-ink-0 text-white py-16">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">{t.about.title}</h1>
          <p className="text-neutral-400 mt-3 text-lg max-w-2xl">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="content-container grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-text-100 mb-6">{t.about.storyTitle}</h2>
            <p className="text-text-300 leading-relaxed mb-4">{t.about.story1}</p>
            <p className="text-text-300 leading-relaxed mb-4">{t.about.story2}</p>
            <p className="text-text-300 leading-relaxed">{t.about.story3}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[["+500", t.about.watches], ["+1000", t.about.clients], ["12", t.about.warranty], ["24/7", t.about.support]].map(([v, l]) => (
              <div key={l} className="bg-surface-1 rounded-2xl p-8 text-center">
                <div className="text-3xl font-bold text-orange-500">{v}</div>
                <div className="text-sm text-text-400 mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface-1">
        <div className="content-container">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-text-100 mb-8 text-center">{t.about.valuesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[t.about.v1, t.about.v2, t.about.v3].map((v) => (
              <div key={v.title} className="bg-surface-0 rounded-2xl p-8 text-center border border-border-1">
                <h3 className="font-semibold text-text-100 text-lg mb-2">{v.title}</h3>
                <p className="text-text-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
