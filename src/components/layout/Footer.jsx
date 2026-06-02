import { Link } from 'react-router-dom'
import { Leaf, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  shop: [
    { to: '/shop/fruits', label: 'Fruits' },
    { to: '/shop/vegetables', label: 'Vegetables' },
    { to: '/shop/herbs', label: 'Herbs & Greens' },
    { to: '/shop/seasonal', label: 'Seasonal' },
    { to: '/shop/bundles', label: 'Bundles' },
  ],
  company: [
    { to: '/about', label: 'Our Story' },
    { to: '/about#farms', label: 'Our Farms' },
    { to: '/about#certifications', label: 'Certifications' },
    { to: '/contact', label: 'Contact Us' },
  ],
  support: [
    { to: '/contact#faq', label: 'FAQ' },
    { to: '/contact#delivery', label: 'Delivery Info' },
    { to: '/contact#returns', label: 'Returns' },
    { to: '/contact#privacy', label: 'Privacy Policy' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display font-bold text-xl text-white mb-4"
            >
              <span className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </span>
              GreenBasket
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Connecting you with certified organic farms since 2019. Fresh, seasonal produce delivered to your door — because eating well should be easy.
            </p>
            {/* Contact info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span>123 Farm Road, Portland, OR 97201</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span>(503) 555-0147</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span>hello@greenbasket.com</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-2">
              {footerLinks.shop.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Newsletter */}
            <div className="mt-8">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">Newsletter</h3>
              <p className="text-xs text-gray-400 mb-3">Get seasonal offers & farm updates.</p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex gap-2"
              >
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 min-w-0 px-3 py-2 text-xs bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  aria-label="Email for newsletter"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-primary-600 text-white text-xs rounded-lg hover:bg-primary-700 transition-colors font-semibold whitespace-nowrap"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} GreenBasket. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">Secure payments:</span>
            <div className="flex items-center gap-2">
              {['Visa', 'MC', 'PayPal', 'Apple Pay'].map((p) => (
                <span
                  key={p}
                  className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded font-mono"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
