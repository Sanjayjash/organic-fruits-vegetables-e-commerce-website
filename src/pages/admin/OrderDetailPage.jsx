import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Package, Truck, MapPin, CreditCard,
  User, Mail, Phone, Calendar, CheckCircle,
} from 'lucide-react'
import api from '../../services/api'

const STATUS_OPTIONS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

const statusColors = {
  pending:    'bg-yellow-100 text-yellow-700 border-yellow-200',
  confirmed:  'bg-blue-100 text-blue-700 border-blue-200',
  processing: 'bg-purple-100 text-purple-700 border-purple-200',
  shipped:    'bg-indigo-100 text-indigo-700 border-indigo-200',
  delivered:  'bg-green-100 text-green-700 border-green-200',
  cancelled:  'bg-red-100 text-red-700 border-red-200',
}

export default function OrderDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => { loadOrder() }, [id])

  const loadOrder = async () => {
    try {
      const data = await api.get(`/orders/${id}`)
      setOrder(data.order)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (newStatus) => {
    setUpdating(true)
    try {
      await api.put(`/orders/${id}/status`, { status: newStatus })
      setOrder(prev => ({ ...prev, status: newStatus }))
    } catch (err) {
      alert(err.message)
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">Order not found</p>
        <Link to="/admin/orders" className="btn-primary mt-4 inline-flex">Back to Orders</Link>
      </div>
    )
  }

  const shipping = order.shippingAddress || order.shipping || {}

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/admin/orders')} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order {order.orderNumber}</h1>
            <p className="text-sm text-gray-500">
              <Calendar className="inline w-3.5 h-3.5 mr-1" />
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
        <div className={`inline-flex items-center px-4 py-2 rounded-xl border font-semibold text-sm capitalize ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
          {order.status}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Items + Status */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <Package className="w-4 h-4 text-primary-600" />
              <h2 className="font-semibold text-gray-900">Items ({order.items?.length})</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {order.items?.map((item, i) => (
                <div key={i} className="px-5 py-3 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover bg-gray-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{item.name}</p>
                    <p className="text-xs text-gray-400">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                  </div>
                  <p className="font-semibold text-gray-900 text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            {/* Totals */}
            <div className="px-5 py-4 bg-gray-50 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${(order.subtotal || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>{order.deliveryFee === 0 ? 'Free' : `$${(order.deliveryFee || 0).toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${(order.taxAmount || order.tax || 0).toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({order.promoCode})</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200">
                <span>Total</span>
                <span className="text-primary-700">${(order.totalAmount || order.total || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Update Status */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3">Update Status</h3>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => updateStatus(s)}
                  disabled={updating || order.status === s}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border capitalize transition-all ${
                    order.status === s
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-primary-400 hover:text-primary-600 disabled:opacity-50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Customer + Shipping + Payment */}
        <div className="space-y-6">
          {/* Customer */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-primary-600" />
              Customer
            </h3>
            <div className="space-y-2 text-sm">
              <p className="font-medium text-gray-900">{shipping.firstName} {shipping.lastName}</p>
              <p className="flex items-center gap-2 text-gray-500">
                <Mail className="w-3.5 h-3.5" />
                {shipping.email}
              </p>
              {shipping.phone && (
                <p className="flex items-center gap-2 text-gray-500">
                  <Phone className="w-3.5 h-3.5" />
                  {shipping.phone}
                </p>
              )}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-600" />
              Shipping Address
            </h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>{shipping.address}</p>
              <p>{shipping.city}, {shipping.state} {shipping.zip}</p>
              <p>{shipping.country || 'US'}</p>
              {shipping.deliveryNote && (
                <p className="mt-2 p-2 bg-amber-50 rounded-lg text-amber-700 text-xs">
                  📝 {shipping.deliveryNote}
                </p>
              )}
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary-600" />
              Payment
            </h3>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Method</span>
                <span className="font-medium capitalize">{order.paymentMethod || 'Card'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Status</span>
                {order.isPaid ? (
                  <span className="flex items-center gap-1 text-green-600 font-semibold text-xs">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Paid
                  </span>
                ) : (
                  <span className="text-red-500 font-semibold text-xs">Unpaid</span>
                )}
              </div>
              {order.paidAt && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Paid On</span>
                  <span className="text-gray-700 text-xs">{new Date(order.paidAt).toLocaleString()}</span>
                </div>
              )}
              {order.paymentResult?.id && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Transaction ID</span>
                  <span className="font-mono text-xs text-gray-700 truncate max-w-[140px]">{order.paymentResult.id}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
