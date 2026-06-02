import { Link } from 'react-router-dom'
import { CheckCircle, Package, Mail, ArrowRight } from 'lucide-react'

export default function OrderSuccessPage() {
  const orderNumber = `GB-${Math.floor(100000 + Math.random() * 900000)}`

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-10 text-center animate-slide-up">
        {/* Success icon */}
        <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-primary-600" />
        </div>

        <h1 className="text-3xl font-display font-bold text-gray-900 mb-3">
          Order Confirmed! 🎉
        </h1>
        <p className="text-gray-500 leading-relaxed mb-6">
          Thank you for your order! Your fresh organic produce is being prepared and will arrive soon.
        </p>

        {/* Order number */}
        <div className="bg-primary-50 rounded-2xl p-4 mb-6">
          <p className="text-sm text-gray-500 mb-1">Order Number</p>
          <p className="text-2xl font-mono font-bold text-primary-700">{orderNumber}</p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: CheckCircle, label: 'Order Placed', done: true },
            { icon: Package, label: 'Being Packed', done: false },
            { icon: Mail, label: 'On the Way', done: false },
          ].map(({ icon: Icon, label, done }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  done ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-gray-500">{label}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-400 mb-8">
          A confirmation email has been sent to your inbox. Expected delivery: <strong>1–3 business days</strong>.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/shop" className="btn-primary flex-1 justify-center">
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/" className="btn-secondary flex-1 justify-center">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
