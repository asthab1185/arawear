import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart }     = useCart()
  const [hovered, setHovered] = useState(false)
  const [added, setAdded]     = useState(false)

  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  function handleQuickAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, product.sizes[1] || product.sizes[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden bg-beige-100 aspect-[3/4] relative">
        <img
          src={hovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.tag && (
            <span className="badge bg-brand-dark text-white text-2xs px-2.5 py-1">
              {product.tag}
            </span>
          )}
          {product.isNew && !product.tag && (
            <span className="badge bg-sage-400 text-white text-2xs px-2.5 py-1">New</span>
          )}
        </div>

        {/* Discount tag */}
        <span className="absolute top-3 right-3 badge bg-blush-300 text-white text-2xs px-2.5 py-1">
          -{discount}%
        </span>

        {/* Quick add – appears on hover */}
        <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300
          ${hovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <button
            onClick={handleQuickAdd}
            className="w-full py-3 bg-white/90 backdrop-blur-sm text-brand-dark
                       text-2xs font-sans font-500 tracking-widest2 uppercase
                       hover:bg-brand-dark hover:text-white transition-colors duration-200"
          >
            {added ? '✓ Added' : 'Quick Add — M'}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="pt-4 pb-2 flex flex-col gap-1">
        <span className="eyebrow text-brand-light">{product.fabric}</span>
        <Link to={`/product/${product.id}`}
          className="font-serif text-lg font-light text-brand-dark hover:text-brand-gray transition-colors leading-snug">
          {product.name}
        </Link>
        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-sans font-500 text-brand-dark">₹{product.price.toLocaleString()}</span>
          <span className="font-sans text-sm text-brand-light line-through">
            ₹{product.originalPrice.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  )
}
