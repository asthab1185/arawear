/**
 * Toast.jsx
 * Lightweight toast notification for cart feedback.
 * Usage: import useToast hook, call show('message').
 */
import { useState, useCallback, useEffect, useRef } from 'react'
import { CheckCircle } from 'lucide-react'

export function useToast() {
  const [toasts, setToasts] = useState([])
  const counterRef = useRef(0)

  const show = useCallback((message, duration = 2500) => {
    const id = ++counterRef.current
    setToasts(t => [...t, { id, message }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), duration)
  }, [])

  return { toasts, show }
}

export function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] flex flex-col gap-3 items-center pointer-events-none">
      {toasts.map(t => (
        <div
          key={t.id}
          className="animate-fade-up flex items-center gap-3 bg-charcoal-800 text-white px-6 py-3 rounded-full shadow-xl font-body text-sm"
        >
          <CheckCircle size={16} className="text-sage-300" />
          {t.message}
        </div>
      ))}
    </div>
  )
}
