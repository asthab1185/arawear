import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Button from '../components/Button'

export default function Cart() {
  const { cart, cartTotal, updateQty, removeFromCart } = useCart()

  const shipping = cartTotal >= 999 ? 0 : 99
  const gst      = Math.round(cartTotal * 0.05)
  const total    = cartTotal + shipping + gst

  if (cart.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <p className="font-serif text-5xl md:text-6xl font-light text-brand-dark mb-4">Your cart is empty.</p>
        <p className="font-sans text-brand-gray mb-10 max-w-sm leading-relaxed">
          Looks like you haven't added anything yet. Browse our collection and find something you love.
        </p>
        <Link to="/shop"><Button size="lg">Shop All Kurtis</Button></Link>
      </div>
    )
  }

  return (
    <div className="pt-20">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-12">
        <h1 className="section-heading mb-10">Shopping Cart</h1>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-16 items-start">

          {/* ── Cart items ── */}
          <div>
            {/* Header row (desktop) */}
            <div className="hidden md:grid grid-cols-[1fr_auto_auto_auto] gap-6 pb-4 border-b border-brand-line mb-2">
              {['Product', 'Size', 'Qty', 'Price'].map(h => (
                <p key={h} className="eyebrow">{h}</p>
              ))}
            </div>

            {/* Items */}
            <div className="divide-y divide-brand-line">
              {cart.map(item => (
                <div key={item.key} className="py-6 grid md:grid-cols-[1fr_auto_auto_auto] gap-6 items-center">
                  {/* Product info */}
                  <div className="flex gap-5">
                    <Link to={`/product/${item.id}`} className="w-24 h-28 flex-shrink-0 overflow-hidden bg-beige-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover object-top" />
                    </Link>
                    <div className="flex flex-col justify-center gap-1">
                      <p className="eyebrow">{item.category}</p>
                      <Link to={`/product/${item.id}`}
                        className="font-serif text-lg font-light text-brand-dark hover:text-brand-gray transition-colors leading-snug">
                        {item.name}
                      </Link>
                      <p className="font-sans text-sm text-brand-light">{item.fabric}</p>
                      {/* Mobile: size + price */}
                      <div className="flex gap-4 mt-1 md:hidden">
                        <span className="text-xs font-sans text-brand-gray">Size: {item.size}</span>
                        <span className="text-sm font-500 font-sans text-brand-dark">₹{(item.price * item.qty).toLocaleString()}</span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.key)}
                        className="text-left text-xs font-sans text-brand-light hover:text-blush-500 transition-colors mt-1 w-max underline underline-offset-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Size (desktop) */}
                  <span className="hidden md:block font-sans text-sm text-brand-gray w-12 text-center">{item.size}</span>

                  {/* Qty control */}
                  <div className="hidden md:flex items-center gap-0 border border-brand-line">
                    <button
                      onClick={() => item.qty === 1 ? removeFromCart(item.key) : updateQty(item.key, item.qty - 1)}
                      className="w-9 h-9 flex items-center justify-center text-brand-gray hover:bg-beige-100 transition-colors text-lg"
                    >−</button>
                    <span className="w-9 text-center font-sans text-sm text-brand-dark">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.key, item.qty + 1)}
                      className="w-9 h-9 flex items-center justify-center text-brand-gray hover:bg-beige-100 transition-colors text-lg"
                    >+</button>
                  </div>

                  {/* Price (desktop) */}
                  <span className="hidden md:block font-sans font-500 text-brand-dark text-right">
                    ₹{(item.price * item.qty).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Order summary ── */}
          <div className="bg-beige-100 p-8 sticky top-24">
            <h2 className="font-serif text-2xl font-light mb-6">Order Summary</h2>

            <div className="flex flex-col gap-4 text-sm font-sans mb-6">
              {[
                ['Subtotal', `₹${cartTotal.toLocaleString()}`],
                ['Shipping', shipping === 0 ? 'Free 🎉' : `₹${shipping}`],
                ['GST (5%)', `₹${gst}`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span className="text-brand-gray">{label}</span>
                  <span className="text-brand-dark font-500">{value}</span>
                </div>
              ))}

              {shipping > 0 && (
                <p className="text-sage-500 text-xs font-500 mt-1">
                  Add ₹{(999 - cartTotal).toLocaleString()} more for free shipping!
                </p>
              )}

              <div className="border-t border-brand-line pt-4 mt-2 flex justify-between text-base">
                <span className="text-brand-dark font-500">Total</span>
                <span className="font-serif text-xl text-brand-dark">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <Button size="lg" className="w-full mb-4">
              Proceed to Checkout
            </Button>

            <Link to="/shop" className="block text-center">
              <Button variant="ghost" size="sm" className="w-full text-brand-light">
                ← Continue Shopping
              </Button>
            </Link>

            <div className="flex items-center justify-center gap-2 mt-6 pt-6 border-t border-brand-line">
              <span className="text-lg">🔒</span>
              <p className="text-2xs font-sans text-brand-light tracking-wide">Secure checkout · UPI · Cards · COD</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
