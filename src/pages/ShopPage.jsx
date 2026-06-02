import { useState, useMemo } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react'
import { products, categories } from '../data/products'
import ProductGrid from '../components/products/ProductGrid'
import SectionHeader from '../components/ui/SectionHeader'
import clsx from 'clsx'

const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
]

export default function ShopPage() {
  const { category: categoryParam } = useParams()
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''

  const [activeCategory, setActiveCategory] = useState(categoryParam || 'all')
  const [sortBy, setSortBy] = useState('default')
  const [priceRange, setPriceRange] = useState([0, 60])
  const [showFilters, setShowFilters] = useState(false)
  const [localSearch, setLocalSearch] = useState(searchQuery)

  const filtered = useMemo(() => {
    let result = [...products]

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory)
    }

    // Search filter
    const q = localSearch.toLowerCase().trim()
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return result
  }, [activeCategory, localSearch, priceRange, sortBy])

  const activeLabel = categories.find((c) => c.id === activeCategory)?.name || 'All Products'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-400 mb-3">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-700">Shop</span>
            {activeCategory !== 'all' && (
              <>
                <span className="mx-2">/</span>
                <span className="text-gray-700 capitalize">{activeLabel}</span>
              </>
            )}
          </nav>
          <SectionHeader
            title={searchQuery ? `Search: "${searchQuery}"` : activeLabel}
            subtitle={`${filtered.length} organic products available`}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── Sidebar ── */}
          <aside className={clsx(
            'lg:w-64 flex-shrink-0',
            showFilters ? 'block' : 'hidden lg:block'
          )}>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24 space-y-8">
              {/* Search */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Search</h3>
                <div className="relative">
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    placeholder="Search products..."
                    className="input-field pr-9 text-sm"
                    aria-label="Search products"
                  />
                  {localSearch ? (
                    <button
                      onClick={() => setLocalSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  )}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
                <ul className="space-y-1">
                  {categories.map(({ id, name, emoji }) => (
                    <li key={id}>
                      <button
                        onClick={() => setActiveCategory(id)}
                        className={clsx(
                          'w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
                          activeCategory === id
                            ? 'bg-primary-50 text-primary-700 font-semibold'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        )}
                      >
                        <span>{emoji}</span>
                        <span>{name}</span>
                        <span className="ml-auto text-xs text-gray-400">
                          {id === 'all'
                            ? products.length
                            : products.filter((p) => p.category === id).length}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>${priceRange[0]}.00</span>
                    <span>${priceRange[1]}.00</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="60"
                    step="5"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-primary-600"
                    aria-label="Maximum price"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      [0, 5],
                      [5, 15],
                      [15, 30],
                      [30, 60],
                    ].map(([min, max]) => (
                      <button
                        key={`${min}-${max}`}
                        onClick={() => setPriceRange([min, max])}
                        className={clsx(
                          'text-xs px-2 py-1.5 rounded-lg border transition-colors',
                          priceRange[0] === min && priceRange[1] === max
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        )}
                      >
                        ${min}–${max}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setActiveCategory('all')
                  setLocalSearch('')
                  setPriceRange([0, 60])
                  setSortBy('default')
                }}
                className="w-full text-sm text-gray-400 hover:text-gray-700 transition-colors underline"
              >
                Reset all filters
              </button>
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden btn-ghost border border-gray-200 text-sm"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {showFilters ? 'Hide Filters' : 'Filters'}
                </button>
                <p className="text-sm text-gray-500">
                  Showing <span className="font-semibold text-gray-900">{filtered.length}</span> results
                </p>
              </div>

              {/* Sort */}
              <div className="relative">
                <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 cursor-pointer">
                  <span>Sort: <strong>{sortOptions.find(s => s.value === sortBy)?.label}</strong></span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full"
                    aria-label="Sort products"
                  >
                    {sortOptions.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Active filters */}
            {(activeCategory !== 'all' || localSearch || priceRange[1] < 60) && (
              <div className="flex flex-wrap gap-2 mb-5">
                {activeCategory !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                    {categories.find(c => c.id === activeCategory)?.name}
                    <button onClick={() => setActiveCategory('all')} aria-label="Remove category filter">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {localSearch && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                    "{localSearch}"
                    <button onClick={() => setLocalSearch('')} aria-label="Clear search">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {priceRange[1] < 60 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                    Under ${priceRange[1]}
                    <button onClick={() => setPriceRange([0, 60])} aria-label="Remove price filter">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}

            <ProductGrid
              products={filtered}
              emptyMessage="No products match your filters."
            />
          </div>
        </div>
      </div>
    </div>
  )
}
