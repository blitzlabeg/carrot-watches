import { useState } from "react"
import { useTranslation } from "@/lib/i18n/context"

const Contact = () => {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="min-h-screen pt-[104px] bg-surface-1">
        <div className="content-container max-w-lg mx-auto text-center py-24">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-2xl font-display font-bold text-text-100 mb-3">{t.contact.success}</h2>
          <p className="text-text-400 mb-6">{t.contact.successDesc}</p>
          <button onClick={() => setSubmitted(false)} className="text-orange-500 font-medium hover:text-orange-500">{t.contact.sendAnother}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-[104px] bg-surface-0">
      <section className="bg-ink-0 text-white py-16">
        <div className="content-container">
          <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight">{t.contact.title}</h1>
          <p className="text-neutral-400 mt-2">{t.contact.subtitle}</p>
        </div>
      </section>

      <div className="content-container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { icon: "📞", title: t.contact.callUs, value: "+20 000 000 0000" },
              { icon: "📧", title: t.contact.email, value: "info@carrot.com" },
              { icon: "🕐", title: t.contact.hours, value: t.contact.hoursValue },
            ].map((c) => (
              <div key={c.title} className="bg-surface-1 rounded-2xl p-6 flex items-center gap-4">
                <div className="text-2xl">{c.icon}</div>
                <div>
                  <div className="text-sm text-text-400">{c.title}</div>
                  <div className="font-semibold text-text-100">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 bg-surface-0 rounded-2xl p-8 border border-border-1">
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label={t.contact.formName} type="text" />
                <Field label={t.contact.formEmail} type="email" />
                <Field label={t.contact.formPhone} type="tel" />
                <Field label={t.contact.formSubject} type="text" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-text-200">{t.contact.formMessage}</label>
                <textarea rows={5} className="w-full rounded-xl border border-border-2 px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 resize-none bg-surface-0 text-text-100" />
              </div>
              <button type="submit" className="bg-orange-500 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-orange-600 transition-colors">
                {t.contact.send}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, type }: { label: string; type: string }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-200">{label}</label>
      <input type={type} className="w-full rounded-xl border border-border-2 px-4 py-3 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 bg-surface-0 text-text-100" />
    </div>
  )
}

export default Contact
