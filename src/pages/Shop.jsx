import { useState, useMemo } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const SORT_OPTIONS = [
  { value: 'default',  label: 'Featured'          },
  { value: 'low-high', label: 'Price: Low to High' },
  { value: 'high-low', label: 'Price: High to Low' },
  { value: 'newest',   label: 'Newest First'       },
]

const PRICE_RANGES = [
  { label: 'All Prices',    min: 0,    max: Infinity },
  { label: 'Under ₹900',   min: 0,    max: 900      },
  { label: '₹900 – ₹1500', min: 900,  max: 1500     },
  { label: 'Above ₹1500',  min: 1500, max: Infinity  },
]

const FABRICS = ['All', 'Pure Cotton', 'Khadi Cotton', 'Mulmul Cotton', 'Georgette', 'Linen Blend', 'Cotton Silk', 'Cotton Poplin']

export default function Shop() {
  const [sort,          setSort]          = useState('default')
  const [priceRange,    setPriceRange]    = useState(0)
  const [fabric,        setFabric]        = useState('All')
  const [mobileFilters, setMobileFilters] = useState(false)

  const filtered = useMemo(() => {
    let result = [...products]

    // Fabric filter
    if (fabric !== 'All') result = result.filter(p => p.fabric === fabric)

    // Price filter
    const { min, max } = PRICE_RANGES[priceRange]
    result = result.filter(p => p.price >= min && p.price <= max)

    // Sort
    if (sort === 'low-high') result.sort((a, b) => a.price - b.price)
    if (sort === 'high-low') result.sort((a, b) => b.price - a.price)
    if (sort === 'newest')   result = result.filter(p => p.isNew).concat(result.filter(p => !p.isNew))

    return result
  }, [sort, priceRange, fabric])

  const FilterPanel = () => (
    <div className="flex flex-col gap-10">
      {/* Fabric */}
      <div>
        <p className="eyebrow mb-4">Fabric</p>
        <div className="flex flex-col gap-2">
          {FABRICS.map(f => (
            <button
              key={f}
              onClick={() => setFabric(f)}
              className={`text-left font-sans text-sm py-1 transition-colors
                ${fabric === f ? 'text-brand-dark font-500' : 'text-brand-gray hover:text-brand-dark'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="eyebrow mb-4">Price Range</p>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((range, i) => (
            <button
              key={range.label}
              onClick={() => setPriceRange(i)}
              className={`text-left font-sans text-sm py-1 transition-colors
                ${priceRange === i ? 'text-brand-dark font-500' : 'text-brand-gray hover:text-brand-dark'}`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() => { setFabric('All'); setPriceRange(0); setSort('default') }}
        className="text-2xs font-sans text-brand-light hover:text-brand-gray tracking-widest uppercase underline underline-offset-4 text-left"
      >
        Clear All
      </button>
    </div>
  )

  return (
    <div className="pt-20">
      {/* Page header */}
      <div className="border-b border-brand-line bg-beige-50">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-12">
          <p className="eyebrow mb-2">ARAWEAR</p>
          <h1 className="section-heading">
            Short Kurtis
          </h1>
          <p className="font-sans text-brand-gray text-sm mt-3">{filtered.length} pieces</p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-10">
        <div className="flex gap-12">

          {/* Sidebar (desktop) */}
          <aside className="hidden md:block w-44 flex-shrink-0 pt-1">
            <FilterPanel />
          </aside>

          {/* Product area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-8 gap-4">
              <button
                className="md:hidden flex items-center gap-2 text-2xs font-sans tracking-widest uppercase text-brand-gray border border-brand-line px-4 py-2"
                onClick={() => setMobileFilters(true)}
              >
                ⊟ Filters
              </button>

              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="ml-auto border border-brand-line bg-beige-50 px-4 py-2 text-sm font-sans text-brand-gray focus:outline-none focus:border-brand-dark cursor-pointer"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-serif text-2xl text-brand-gray italic mb-4">No kurtis found</p>
                <p className="font-sans text-sm text-brand-light">Try a different filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/40" onClick={() => setMobileFilters(false)} />
          <div className="w-72 bg-beige-50 h-full overflow-y-auto p-8 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <p className="font-serif text-xl">Filters</p>
              <button onClick={() => setMobileFilters(false)} className="text-brand-gray text-xl">✕</button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  )
}
