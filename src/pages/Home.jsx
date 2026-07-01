import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const testimonials = [
  { name: 'Priya M.', city: 'Ahmedabad', text: 'The Chikankari short kurti is everything. Soft, beautifully packed, sizing is spot-on. ARAWEAR is my go-to now.', rating: 5 },
  { name: 'Ritu S.',  city: 'Jaipur',    text: 'Finally a brand that gets what modern Indian women actually want to wear every day. Every piece feels considered.', rating: 5 },
  { name: 'Ananya K.',city: 'Mumbai',    text: 'Ordered the Khadi short kurti on a whim — arrived in two days and I have worn it four times since. Worth every rupee.', rating: 5 },
]

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill={i < n ? 'currentColor' : 'none'}
          stroke="currentColor" strokeWidth="1"
          className={`w-3.5 h-3.5 ${i < n ? 'text-beige-400' : 'text-brand-line'}`}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Home() {
  const [email, setEmail] = useState('')
  const [subbed, setSubbed] = useState(false)

  const featured = products.filter(p => p.tag === 'Bestseller' || p.isNew).slice(0, 4)

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
        <img
          src="https://www.nishorama.com/cdn/shop/files/P1004081.jpg?v=1741245459&width=1100"
          alt="ARAWEAR short kurtis"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 pb-20 md:pb-28 w-full">
          <p className="eyebrow text-white/60 mb-4">New Collection · 2025</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none mb-6 max-w-3xl">
            Short Kurtis,<br />
            <em className="italic text-beige-200">Endless Style.</em>
          </h1>
          <p className="font-sans text-base text-white/70 max-w-md mb-10 leading-relaxed">
            Premium short kurtis in natural fabrics — handcrafted for the woman who moves between tradition and today.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop">
              <Button size="lg" className=" text-brand-dark hover:bg-beige-100 border-0">
                Shop All Kurtis
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-beige-100 border-1">
                Our Story
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <div className="w-px h-8 bg-white animate-pulse" />
          <span className="text-2xs font-sans text-white tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-brand-dark py-4 overflow-hidden">
        <div className="flex gap-16 animate-[marquee_18s_linear_infinite] whitespace-nowrap w-max">
          {['Free shipping on ₹999+', 'Handcrafted in India', 'Natural fabrics', 'Short kurti specialists', 'Easy 7-day returns',
            'Free shipping on ₹999+', 'Handcrafted in India', 'Natural fabrics', 'Short kurti specialists', 'Easy 7-day returns'].map((t, i) => (
            <span key={i} className="text-beige-300 text-2xs font-sans tracking-widest uppercase">
              {t}<span className="ml-16 text-beige-500">✦</span>
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>

      {/* ── FEATURED ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 md:py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow mb-3">Handpicked for you</p>
            <h2 className="section-heading">
              Featured<br /><em className="italic font-light">Short Kurtis</em>
            </h2>
          </div>
          <Link to="/shop"><Button variant="outline" size="sm">View All →</Button></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>


      {/* ── BRAND STATS ── */}
      <section className="md:py-20 max-w-screen-xl mx-auto ">
        <div className=" grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[['200+', 'Artisan Partners'], ['12,000+', 'Happy Customers'], ['100%', 'Natural Fabrics'], ['48hr', 'Dispatch Time']].map(([stat, label]) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span className="font-serif text-4xl md:text-5xl font-light text-brand-dark">{stat}</span>
              <span className="eyebrow">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── EDITORIAL CTA ── */}
      <section className="relative overflow-hidden">
        <div >
          <div className="bg-beige-100 border-b border-brand-line flex flex-col justify-center px-10 md:px-16 py-16">
            <p className="eyebrow mb-4">The ARAWEAR way</p>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-dark leading-tight mb-6">
              Short kurtis,<br /><em className="italic">big craft.</em>
            </h2>
            <p className="font-sans text-brand-gray leading-relaxed mb-8 max-w-sm">
              Every short kurti connects to an artisan's hands — block printers in Rajasthan, chikankari embroiderers in UP, weavers in Gujarat. Short in length, rich in story.
            </p>
            <Link to="/about"><Button variant="outline" size="md">Meet Our Makers</Button></Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-beige-50 py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">What she said</p>
            <h2 className="section-heading">Loved by Women<br /><em className="italic font-light">Across India</em></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white p-8 border border-brand-line flex flex-col gap-4">
                <Stars n={t.rating} />
                <p className="font-serif text-lg font-light text-brand-dark leading-relaxed italic">"{t.text}"</p>
                <div className="mt-auto pt-4 border-t border-brand-line">
                  <p className="font-sans font-500 text-sm text-brand-dark">{t.name}</p>
                  <p className="eyebrow">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-brand-dark py-20 md:py-28">
        <div className="max-w-lg mx-auto px-6 text-center">
          <p className="eyebrow text-beige-500 mb-4">Stay in the loop</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-beige-100 mb-4">
            New drops,<br /><em className="italic text-beige-300">first to know.</em>
          </h2>
          <p className="font-sans text-beige-400 mb-10 text-sm leading-relaxed">
            Subscribe and get 10% off your first order. No spam — just beautiful short kurtis.
          </p>
          {subbed ? (
            <div className="py-4">
              <p className="font-serif text-2xl text-beige-200 italic">✓ You're on the list.</p>
              <p className="text-beige-400 text-sm mt-2 font-sans">Check your inbox for your discount code.</p>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); if (email) setSubbed(true) }} className="flex gap-0">
              <input
                type="email" required placeholder="Your email address" value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 bg-white/5 border border-white/20 text-beige-100
                           placeholder-beige-500 font-sans text-sm focus:outline-none focus:border-beige-300 transition-colors"
              />
              <button type="submit"
                className="px-6 bg-beige-300 text-brand-dark text-2xs font-500 tracking-widest uppercase font-sans hover:bg-beige-200 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
