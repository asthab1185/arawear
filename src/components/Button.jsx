/**
 * Reusable Button component
 * variants: 'primary' | 'outline' | 'ghost'
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-sans tracking-widest2 uppercase text-2xs font-500 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-dark'

  const variants = {
    primary: 'bg-brand-dark text-white hover:bg-brand-gray active:scale-[0.98]',
    outline:  'border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white active:scale-[0.98]',
    ghost:    'text-brand-gray hover:text-brand-dark underline underline-offset-4',
  }

  const sizes = {
    sm: 'px-5 py-2.5',
    md: 'px-8 py-3.5',
    lg: 'px-10 py-4',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
