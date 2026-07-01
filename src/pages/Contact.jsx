import { useState } from 'react'
import Button from '../components/Button'

const faqs = [
  { q: 'How long does delivery take?',         a: 'Standard delivery takes 3–5 working days. Express (1–2 days) available at checkout.' },
  { q: 'What is your return policy?',          a: 'Hassle-free returns within 7 days of delivery. Item must be unwashed and unused.' },
  { q: 'Do you offer COD (Cash on Delivery)?', a: 'Yes! COD is available across India for orders below ₹5,000.' },
  { q: 'How do I find my correct size?',       a: 'Use the Size Guide on each product page — we provide chest, waist, and hip measurements for every size.' },
]

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', subject: '', message: '' })
  const [sent,   setSent]   = useState(false)
  const [errors, setErrors] = useState({})
  const [openFaq, setOpenFaq] = useState(null)

  function validate() {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setSent(true)
  }

  const field = (key, placeholder, type = 'text', isTextarea = false) => (
    <div className="flex flex-col gap-1.5">
      {isTextarea ? (
        <textarea
          rows={5} placeholder={placeholder} value={form[key]}
          onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: '' })) }}
          className={`input-base resize-none ${errors[key] ? 'border-blush-400' : ''}`}
        />
      ) : (
        <input
          type={type} placeholder={placeholder} value={form[key]}
          onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: '' })) }}
          className={`input-base ${errors[key] ? 'border-blush-400' : ''}`}
        />
      )}
      {errors[key] && <p className="text-blush-500 text-xs font-sans">{errors[key]}</p>}
    </div>
  )

  return (
    <div className="pt-20">

      {/* ── Header ── */}
      <div className="bg-beige-100 border-b border-brand-line">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-16">
          <p className="eyebrow mb-3">We're here to help</p>
          <h1 className="section-heading">
            Get in<br />
            <em className="italic font-light">Touch</em>
          </h1>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-16 lg:gap-24">

        {/* ── Contact info ── */}
        <div>
          <p className="font-sans text-brand-gray leading-relaxed mb-10 max-w-sm">
            Questions about an order, a product, or just want to say hello? We read every message and reply within 24 hours.
          </p>

          {[
            { icon: '📍', label: 'Studio Address', value: 'Ring Road, Surat, Gujarat 395002, India' },
            { icon: '📧', label: 'Email Us',        value: 'hello@arawear.in' },
            { icon: '📞', label: 'Call / WhatsApp', value: '+91 99999 00000' },
            { icon: '🕐', label: 'Working Hours',   value: 'Monday – Saturday, 10am – 6pm IST' },
          ].map(({ icon, label, value }) => (
            <div key={label} className="flex gap-5 mb-8">
              <span className="text-2xl mt-0.5">{icon}</span>
              <div>
                <p className="eyebrow mb-1">{label}</p>
                <p className="font-sans text-brand-dark text-sm">{value}</p>
              </div>
            </div>
          ))}

          {/* FAQ accordion */}
          <div className="mt-12 border-t border-brand-line pt-10">
            <p className="eyebrow mb-6">Quick answers</p>
            <div className="flex flex-col">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-brand-line">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span className="font-sans text-sm text-brand-dark font-500">{faq.q}</span>
                    <span className={`text-brand-gray text-lg transition-transform duration-200 flex-shrink-0 ml-4
                      ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <p className="font-sans text-sm text-brand-gray leading-relaxed pb-4 pr-8">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Form ── */}
        <div>
          {sent ? (
            <div className="flex flex-col items-start justify-center h-full gap-4 py-12">
              <span className="text-4xl">🌿</span>
              <h2 className="font-serif text-3xl font-light text-brand-dark">Message received!</h2>
              <p className="font-sans text-brand-gray leading-relaxed max-w-xs">
                Thank you for reaching out. We'll be in touch within 24 hours.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                className="mt-4 text-sm font-sans text-brand-gray underline underline-offset-4 hover:text-brand-dark transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <h2 className="font-serif text-2xl font-light text-brand-dark mb-2">Send a Message</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {field('name', 'Your name *')}
                {field('email', 'Email address *', 'email')}
              </div>
              {field('subject', 'Subject (optional)')}
              {field('message', 'Your message *', 'text', true)}
              <div className="pt-2">
                <Button type="submit" size="lg">Send Message</Button>
              </div>
              <p className="font-sans text-2xs text-brand-light">We typically respond within 24 hours.</p>
            </form>
          )}
        </div>
      </div>

    </div>
  )
}
