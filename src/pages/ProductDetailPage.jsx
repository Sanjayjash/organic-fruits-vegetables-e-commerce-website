import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart, Heart, Star, Plus, Minus, ArrowLeft,
  Check, Leaf, Truck, ShieldCheck, ChevronRight
} from 'lucide-react'
import { getProductById, getRelatedProducts } from '../data/products'
import useCartStore from '../store/cartStore'
import useWishlistStore from '../store/wishlistStore'
import ProductCard from '../components/products/ProductCard'
import StarRating from '../components/ui/StarRating'
import Badge from '../components/ui/Badge'
import clsx from 'clsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)

  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [addedToCart, setAddedToCart] = useState(false)
  const [activeTab, setActiveTab] = useState('details')

  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const { toggle: toggleWishlist, isWishlisted } = useWishlistStore()

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <span className="text-6xl mb-4">🍃</span>
        <h1 className="text-2xl font-display font-bold text-gray-900 mb-2">Product not found</h1>
        <p className="text-gray-500 mb-6">This product may no longer be available.</p>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    )
  }

  const related = getRelatedProducts(product)
  const wishlisted = isWishlisted(product.id)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleAddToCart = () => {
    addItem(product, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleBuyNow = () => {
    addItem(product, quantity)
    navigate('/checkout')
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-1 text-sm text-gray-400" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/shop" className="hover:text-primary-600 transition-colors">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              to={`/shop/${product.category}`}
              className="hover:text-primary-600 transition-colors capitalize"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-700 truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          {/* ── Images ── */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-100 relative">
              <img
                src={product.images?.[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <Badge
                  type={product.badgeType === 'green' ? 'green' : 'orange'}
                  size="lg"
                  className="absolute top-4 left-4"
                >
                  {product.badge}
                </Badge>
              )}
            </div>
            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={clsx(
                      'w-20 h-20 rounded-xl overflow-hidden border-2 transition-all',
                      activeImage === i ? 'border-primary-500' : 'border-gray-200 hover:border-primary-300'
                    )}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ── */}
          <div className="flex flex-col">
            {/* Category + certifications */}
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge type="green">{product.category}</Badge>
              {product.certifications?.map((cert) => (
                <Badge key={cert} type="gray">{cert}</Badge>
              ))}
            </div>

            <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            <div className="mt-3">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
            </div>

            {/* Origin */}
            <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
              <Leaf className="w-4 h-4 text-primary-500" />
              Origin: <span className="font-medium text-gray-700">{product.origin}</span>
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-5">
              <span className="text-4xl font-bold text-primary-700">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <Badge type="orange" size="lg">Save {discount}%</Badge>
                </>
              )}
            </div>
            <p className="text-sm text-gray-400 mt-1">{product.unit} · {product.weight}</p>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mt-5 text-sm">{product.description}</p>

            {/* Benefits */}
            <div className="mt-5 grid grid-cols-2 gap-2">
              {product.benefits?.map((b) => (
                <div key={b} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>

            {/* Bundle contents */}
            {product.contents && (
              <div className="mt-4 p-4 bg-primary-50 rounded-xl">
                <p className="text-sm font-semibold text-primary-800 mb-2">What's in the box:</p>
                <div className="flex flex-wrap gap-2">
                  {product.contents.map((item) => (
                    <span key={item} className="text-xs bg-white text-primary-700 border border-primary-200 px-2 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold text-gray-700">Quantity:</label>
                <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-xs text-gray-400">{product.stock} in stock</span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className={clsx(
                    'btn-primary flex-1 transition-all',
                    addedToCart && 'bg-primary-800'
                  )}
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={clsx(
                    'p-3 rounded-full border-2 transition-all',
                    wishlisted
                      ? 'border-red-400 bg-red-50 text-red-500'
                      : 'border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-400'
                  )}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart className={clsx('w-5 h-5', wishlisted && 'fill-red-500')} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="btn-secondary w-full"
              >
                Buy Now
              </button>
            </div>

            {/* Trust icons */}
            <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-3 gap-4 text-center">
              {[
                { icon: Leaf, label: 'USDA Organic' },
                { icon: Truck, label: 'Fast Delivery' },
                { icon: ShieldCheck, label: 'Satisfaction Guarantee' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <Icon className="w-5 h-5 text-primary-500" />
                  <span className="text-xs text-gray-500 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="mt-16 border-t border-gray-100 pt-10">
          <div className="flex gap-1 border-b border-gray-200 mb-8 overflow-x-auto">
            {['details', 'benefits', 'delivery'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={clsx(
                  'px-5 py-3 text-sm font-medium capitalize whitespace-nowrap transition-colors border-b-2 -mb-px',
                  activeTab === tab
                    ? 'border-primary-600 text-primary-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                )}
              >
                {tab === 'benefits' ? 'Health Benefits' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'details' && (
            <div className="prose prose-sm max-w-3xl text-gray-600">
              <p className="text-base leading-relaxed">{product.description}</p>
              <ul className="mt-4 space-y-2">
                <li><strong>Origin:</strong> {product.origin}</li>
                <li><strong>Weight:</strong> {product.weight}</li>
                <li><strong>Certifications:</strong> {product.certifications?.join(', ')}</li>
                <li><strong>Unit:</strong> {product.unit}</li>
              </ul>
            </div>
          )}

          {activeTab === 'benefits' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              {product.benefits?.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 p-4 bg-primary-50 rounded-xl"
                >
                  <Check className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-800">{benefit}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="max-w-2xl space-y-4 text-sm text-gray-600">
              <div className="p-4 bg-primary-50 rounded-xl flex gap-3">
                <Truck className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Standard Delivery: 1–3 business days</p>
                  <p className="text-gray-500 mt-1">Free on orders over $50, otherwise $4.99</p>
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl flex gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Freshness Guarantee</p>
                  <p className="text-gray-500 mt-1">If you're not happy with the freshness or quality, we'll replace it or refund you — no questions asked.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">
              You might also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
