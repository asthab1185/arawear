import { Link } from 'react-router-dom'
import Button from '../components/Button'



const values = [
  { icon: '🧵', title: 'Artisan First', body: 'We design around the craft, not the other way around. Every technique on the garment has a name behind it.' },
  { icon: '🌿', title: 'Earth Aware', body: 'Natural dyes, recycled packaging, unbleached fabrics. We measure our footprint and publish it every year.' },
  { icon: '📏', title: 'Size Inclusive', body: 'Real fit charts, modelled across XS to 3XL. Because every woman deserves to see herself in the clothes.' },
  { icon: '🤝', title: 'Fair Trade', body: 'Artisans set their prices. We pay within 15 days. No haggling, no exploitation — only partnership.' },
]

export default function About() {
  return (
    <div className="pt-20">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className=" min-h-[70vh]">
          
          <div className="bg-beige-100 border-b border-brand-line flex flex-col justify-center px-10 md:px-16 lg:px-20 py-20 w-full">
            <p className="eyebrow mb-5">Our Story</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-brand-dark leading-tight mb-6">
              Modern Indian<br />
              <em className="italic text-beige-500">Aesthetic Wear.</em>
            </h1>
            <p className="font-sans text-brand-gray leading-relaxed max-w-md text-base">
              ARAWEAR started with a question: why do beautiful Indian clothes feel like a compromise — either too traditional for the office or too casual for a celebration? We built the brand to collapse that false choice.
            </p>
          </div>
        </div>
      </section>

      {/* ── Mission ── */}
      <section className="max-w-screen-md mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
        <p className="eyebrow mb-5">What we believe</p>
        <blockquote className="font-serif text-3xl md:text-4xl font-light text-brand-dark leading-relaxed italic">
          "Indian craft is not a category. It is a language. We are here to keep it spoken — daily, fluently, and with pride."
        </blockquote>
        <p className="font-sans text-brand-light mt-6 text-sm tracking-widest">— Founder, ARAWEAR</p>
      </section>
    
   

      {/* ── Values ── */}
      <section className="py-0 md:py-18 max-w-screen-xl mx-auto px-6 md:px-10">
        <p className="eyebrow mb-3">What guides us</p>
        <h2 className="section-heading mb-14">Our Values</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
          {values.map(({ icon, title, body }) => (
            <div key={title} className="border border-brand-line p-8 flex flex-col gap-4 hover:border-beige-300 transition-colors">
              <span className="text-3xl">{icon}</span>
              <h3 className="font-serif text-xl font-light text-brand-dark">{title}</h3>
              <p className="font-sans text-brand-gray text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-brand-dark py-16 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 ">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {[['200+', 'Artisan Partners'], ['12,000+', 'Orders Delivered'], ['4', 'States of Origin'], ['100%', 'Natural Fabrics']].map(([n, l]) => (
              <div key={l}>
                <p className="font-serif text-4xl md:text-5xl font-light text-beige-200 mb-2">{n}</p>
                <p className="eyebrow text-beige-500">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 text-center px-6">
        <p className="eyebrow mb-4">Ready to explore?</p>
        <h2 className="section-heading mb-8">Find your<br /><em className="italic font-light">perfect kurti</em></h2>
        <Link to="/shop"><Button size="lg">Shop the Collection</Button></Link>
      </section>

    </div>
  )
}
