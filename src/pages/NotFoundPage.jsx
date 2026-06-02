import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 py-16 bg-gray-50">
      <span className="text-8xl mb-6" role="img" aria-label="wilted plant">🥀</span>
      <h1 className="text-5xl font-display font-bold text-gray-900 mb-3">404</h1>
      <h2 className="text-2xl font-display font-semibold text-gray-700 mb-4">
        Page not found
      </h2>
      <p className="text-gray-500 max-w-md mb-8">
        Looks like this page has wilted. The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/" className="btn-primary">
          Go Home
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/shop" className="btn-secondary">
          Browse Shop
        </Link>
      </div>
    </div>
  )
}
