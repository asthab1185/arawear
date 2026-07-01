import { createContext, useContext, useReducer, useEffect } from 'react'

// ─── Context ──────────────────────────────────────────────────────────────────
const CartContext = createContext(null)

// ─── Reducer ──────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {

    case 'ADD': {
      const { product, size } = action.payload
      const key = `${product.id}-${size}`
      const existing = state.find(i => i.key === key)
      if (existing) {
        return state.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...state, { ...product, size, key, qty: 1 }]
    }

    case 'REMOVE':
      return state.filter(i => i.key !== action.payload)

    case 'UPDATE_QTY':
      return state.map(i =>
        i.key === action.payload.key
          ? { ...i, qty: Math.max(1, action.payload.qty) }
          : i
      )

    case 'CLEAR':
      return []

    default:
      return state
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  // Persist cart in localStorage
  const saved = JSON.parse(localStorage.getItem('ara_cart') || '[]')
  const [cart, dispatch] = useReducer(cartReducer, saved)

  useEffect(() => {
    localStorage.setItem('ara_cart', JSON.stringify(cart))
  }, [cart])

  const addToCart    = (product, size) => dispatch({ type: 'ADD',        payload: { product, size } })
  const removeFromCart = (key)         => dispatch({ type: 'REMOVE',     payload: key })
  const updateQty    = (key, qty)      => dispatch({ type: 'UPDATE_QTY', payload: { key, qty } })
  const clearCart    = ()              => dispatch({ type: 'CLEAR' })

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
