import { Link } from 'react-router-dom'
import { ArrowRight, Leaf, Truck, ShieldCheck, RefreshCcw, Star } from 'lucide-react'
import { getFeaturedProducts, categories } from '../data/products'
import ProductGrid from '../components/products/ProductGrid'
import SectionHeader from '../components/ui/SectionHeader'

const features = [
  {
    icon: Leaf,
    title: '100% Certified Organic',
    description: 'Every product is USDA certified organic — no synthetic pesticides, ever.',
    color: 'bg-primary-50 text-primary-600',
  },
  {
    icon: Truck,
    title: 'Farm-Fresh Delivery',
    description: 'Harvested within 24 hours of delivery. Free shipping on orders over $50.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Guaranteed',
    description: 'Not happy? We\'ll replace it or refund you — no questions asked.',
    color: 'bg-accent-50 text-accent-600',
  },
  {
    icon: RefreshCcw,
    title: 'Seasonal & Fresh',
    description: 'Our selection changes with the seasons to bring you the best of each harvest.',
    color: 'bg-purple-50 text-purple-600',
  },
]

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Portland, OR',
    rating: 5,
    text: 'GreenBasket has completely changed how our family eats. The produce is fresher than anything at our local grocery store.',
    avatar: 'S',
  },
  {
    name: 'James T.',
    location: 'Seattle, WA',
    rating: 5,
    text: 'I love knowing exactly where my food comes from. The farm-to-table transparency is unmatched. Highly recommend the veggie box!',
    avatar: 'J',
  },
  {
    name: 'Emily R.',
    location: 'San Francisco, CA',
    rating: 5,
    text: 'The strawberries are absolutely incredible — so sweet and flavorful. I\'ll never go back to supermarket berries.',
    avatar: 'E',
  },
]

const stats = [
  { value: '50+', label: 'Local Farms' },
  { value: '200+', label: 'Products' },
  { value: '15K+', label: 'Happy Customers' },
  { value: '98%', label: 'Satisfaction Rate' },
]

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="animate-fade-in">
      {/* ── Hero Section ── */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #fdf8f0 100%)',
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #86efac, transparent)' }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-10 left-10 w-64 h-64 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #fb923c, transparent)' }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div className="animate-slide-up">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-6">
                <Leaf className="w-4 h-4" />
                100% Certified Organic
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 leading-tight">
                Farm Fresh
                <span className="text-primary-600 block">Organic Goodness</span>
                <span className="text-4xl md:text-5xl lg:text-6xl">Delivered</span>
              </h1>
              <p className="mt-6 text-xl text-gray-600 leading-relaxed max-w-lg">
                Seasonal fruits and vegetables, sourced directly from certified organic farms — delivered to your door within 24 hours of harvest.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link to="/shop" className="btn-primary text-base px-8 py-4">
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/about" className="btn-secondary text-base px-8 py-4">
                  Our Story
                </Link>
              </div>
              {/* Trust badges */}
              <div className="flex items-center gap-6 mt-8 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">4.9 · 15K+ reviews</span>
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-sm text-gray-600 font-medium">🚚 Free delivery over $50</span>
              </div>
            </div>

            {/* Image collage */}
            <div className="relative hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=400&q=80"
                  alt="Fresh organic vegetables"
                  className="rounded-2xl w-full h-64 object-cover shadow-lg mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1490885578174-acda8905c2c6?w=400&q=80"
                  alt="Fresh organic fruits"
                  className="rounded-2xl w-full h-64 object-cover shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80"
                  alt="Organic produce"
                  className="rounded-2xl w-full h-52 object-cover shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=400&q=80"
                  alt="Farm fresh herbs"
                  className="rounded-2xl w-full h-52 object-cover shadow-lg mt-4"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <span className="text-3xl">🌿</span>
                <div>
                  <p className="text-xs text-gray-500">Today's Harvest</p>
                  <p className="text-sm font-bold text-gray-900">Just Delivered</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-primary-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="text-3xl md:text-4xl font-display font-bold">{value}</p>
                <p className="text-primary-200 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category Cards ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Browse by Category"
            title="What are you looking for?"
            subtitle="Explore our wide selection of certified organic produce across every category."
            centered
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-10">
            {categories.filter(c => c.id !== 'all').map(({ id, name, emoji }) => (
              <Link
                key={id}
                to={`/shop/${id}`}
                className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-gray-50 hover:bg-primary-50 border border-transparent hover:border-primary-200 transition-all duration-200 hover:-translate-y-1"
              >
                <span className="text-3xl" role="img" aria-label={name}>{emoji}</span>
                <span className="text-sm font-semibold text-gray-700 group-hover:text-primary-700 transition-colors text-center">
                  {name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Freshly Picked"
              title="Featured Products"
              subtitle="Hand-selected seasonal favorites from our farm partners."
            />
            <Link
              to="/shop"
              className="flex-shrink-0 inline-flex items-center gap-1 text-primary-600 font-semibold text-sm hover:text-primary-700 transition-colors"
            >
              View all products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why GreenBasket"
            title="More than just groceries"
            subtitle="We're on a mission to make organic eating accessible, affordable, and delightful."
            centered
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {features.map(({ icon: Icon, title, description, color }) => (
              <div
                key={title}
                className="p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Banner ── */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)' }}
      >
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1600&q=60)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-5xl" role="img" aria-label="basket">🧺</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-4 mb-4">
            Try Our Seasonal Bundles
          </h2>
          <p className="text-primary-200 text-lg max-w-xl mx-auto mb-8">
            Save up to 25% with our curated fruit and veggie boxes — perfect for families, meal preppers, and smoothie lovers.
          </p>
          <Link to="/shop/bundles" className="btn-primary bg-white text-primary-800 hover:bg-primary-50 text-base px-8 py-4">
            Explore Bundles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Customer Love"
            title="What our customers say"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {testimonials.map(({ name, location, rating, text, avatar }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center mb-1">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed my-4 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{name}</p>
                    <p className="text-xs text-gray-400">{location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="py-16 bg-primary-50 border-t border-primary-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <span className="text-4xl" role="img" aria-label="mail">📬</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mt-4 mb-2">
            Get seasonal deals & farm stories
          </h2>
          <p className="text-gray-500 mb-6">
            Join 15,000+ subscribers who receive weekly harvest updates and exclusive offers.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="input-field flex-1"
              aria-label="Email address for newsletter"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe Free
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  )
}
