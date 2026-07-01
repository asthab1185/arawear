import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getProductById, products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'

export default function ProductDetail() {
  const { id }          = useParams()
  const navigate        = useNavigate()
  const { addToCart }   = useCart()
  const product         = getProductById(id)

  const [selectedSize, setSelectedSize] = useState('')
  const [added, setAdded]               = useState(false)
  const [sizeError, setSizeError]       = useState(false)
  const [activeImg, setActiveImg]       = useState(0)

  if (!product) {
    return (
      <div className="pt-28 text-center py-24">
        <p className="font-serif text-2xl text-brand-gray mb-4">Product not found</p>
        <Link to="/shop"><Button>Back to Shop</Button></Link>
      </div>
    )
  }

  const images = [product.image, product.hoverImage].filter(Boolean)
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  const related  = products.filter(p => p.fabric === product.fabric && p.id !== product.id).slice(0, 4)

  function handleAddToCart() {
    if (!selectedSize) { setSizeError(true); return }
    setSizeError(false)
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-5 border-b border-brand-line">
        <nav className="flex gap-2 items-center text-2xs font-sans tracking-wide text-brand-light uppercase">
          <Link to="/" className="hover:text-brand-dark transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-brand-dark transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-brand-gray">{product.name}</span>
        </nav>
      </div>

      {/* Main product layout */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-20">

          {/* ── Images ── */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex flex-col gap-3 w-16 flex-shrink-0">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-16 aspect-square overflow-hidden border-2 transition-colors
                      ${activeImg === i ? 'border-brand-dark' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="flex-1 aspect-[3/4] overflow-hidden bg-beige-100 relative">
              <img
                src={images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover object-top"
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.tag && (
                  <span className="badge bg-brand-dark text-white px-3 py-1 text-2xs">{product.tag}</span>
                )}
                <span className="badge bg-blush-300 text-white px-3 py-1 text-2xs">-{discount}%</span>
              </div>
            </div>
          </div>

          {/* ── Info ── */}
          <div className="flex flex-col">
            <p className="eyebrow mb-2">{product.fabric}</p>
            <h1 className="font-serif text-3xl md:text-4xl font-light text-brand-dark leading-snug mb-5">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-brand-line">
              <span className="font-sans text-2xl font-500 text-brand-dark">
                ₹{product.price.toLocaleString()}
              </span>
              <span className="font-sans text-base text-brand-light line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <span className="font-sans text-sm text-sage-500 font-500">
                Save {discount}%
              </span>
            </div>

            {/* Description */}
            <p className="font-sans text-brand-gray leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Colors */}
            <div className="mb-6">
              <p className="text-2xs font-sans tracking-widest uppercase text-brand-gray mb-3">
                Available Colors
              </p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map(c => (
                  <span key={c} className="px-3 py-1.5 border border-brand-line text-sm font-sans text-brand-gray">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-2xs font-sans tracking-widest uppercase text-brand-gray">Select Size</p>
                <button className="text-2xs font-sans underline underline-offset-4 text-brand-light hover:text-brand-gray">
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => { setSelectedSize(s); setSizeError(false) }}
                    className={`w-12 h-12 border text-sm font-sans transition-all duration-150
                      ${selectedSize === s
                        ? 'border-brand-dark bg-brand-dark text-white'
                        : 'border-brand-line text-brand-gray hover:border-brand-gray'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="text-blush-500 text-xs font-sans mt-2">Please select a size to continue.</p>
              )}
            </div>

            {/* Add to cart */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="flex-1"
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </Button>
              <Button
                onClick={() => { handleAddToCart(); if (selectedSize) navigate('/cart') }}
                variant="outline"
                size="lg"
                className="flex-1"
              >
                Buy Now
              </Button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brand-line">
              {[
                ['🚚', 'Free Shipping', 'On orders ₹999+'],
                ['↩', 'Easy Returns', '7-day hassle free'],
                ['🧵', 'Handcrafted', 'By skilled artisans'],
              ].map(([icon, title, sub]) => (
                <div key={title} className="text-center">
                  <span className="text-xl block mb-1">{icon}</span>
                  <p className="font-sans text-xs font-500 text-brand-dark">{title}</p>
                  <p className="font-sans text-2xs text-brand-light mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-beige-50 py-16 md:py-24">
          <div className="max-w-screen-xl mx-auto px-6 md:px-10">
            <p className="eyebrow mb-3">You might also like</p>
            <h2 className="section-heading mb-10">More Short Kurtis</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
