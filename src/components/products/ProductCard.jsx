import { Link } from 'react-router-dom'
import { ShoppingCart, Heart, Star } from 'lucide-react'
import useCartStore from '../../store/cartStore'
import useWishlistStore from '../../store/wishlistStore'
import clsx from 'clsx'

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem)
  const { toggle: toggleWishlist, isWishlisted } = useWishlistStore()
  const wishlisted = isWishlisted(product.id)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  return (
    <article className="card group relative">
      <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
        {/* Image */}
        <div className="relative overflow-hidden aspect-square bg-gray-100">
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Badge */}
          {product.badge && (
            <span
              className={clsx(
                'absolute top-3 left-3 badge text-xs font-bold',
                product.badgeType === 'green' ? 'badge-green' : 'badge-orange'
              )}
            >
              {product.badge}
            </span>
          )}
          {/* Discount badge */}
          {discount && (
            <span className="absolute top-3 right-10 badge bg-red-100 text-red-700 text-xs font-bold">
              -{discount}%
            </span>
          )}
          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:bg-white transition-all"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              className={clsx(
                'w-4 h-4 transition-colors',
                wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400 group-hover:text-gray-600'
              )}
            />
          </button>
          {/* Quick add overlay on hover */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full py-3 bg-primary-600 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1 capitalize">
            {product.category}
          </p>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={clsx(
                    'w-3 h-3',
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-200 fill-gray-200'
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400">({product.reviewCount})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-primary-700">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400">{product.unit}</span>
          </div>

          {/* Stock indicator */}
          {product.stock <= 10 && (
            <p className="text-xs text-orange-500 font-medium mt-1.5">
              Only {product.stock} left!
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}
