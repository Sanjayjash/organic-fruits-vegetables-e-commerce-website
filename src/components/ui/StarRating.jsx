import { Star } from 'lucide-react'
import clsx from 'clsx'

export default function StarRating({ rating, reviewCount, size = 'sm' }) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }
  const iconClass = sizes[size] || sizes.sm

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={clsx(
              iconClass,
              i < Math.floor(rating)
                ? 'fill-amber-400 text-amber-400'
                : i < rating
                ? 'fill-amber-200 text-amber-200'
                : 'fill-gray-200 text-gray-200'
            )}
          />
        ))}
      </div>
      <span className="text-sm font-semibold text-gray-700">{rating}</span>
      {reviewCount !== undefined && (
        <span className="text-sm text-gray-400">({reviewCount} reviews)</span>
      )}
    </div>
  )
}
