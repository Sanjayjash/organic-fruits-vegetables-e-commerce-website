import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, User, Mail, Calendar, ShoppingCart,
  MapPin, Heart, ShieldCheck,
} from 'lucide-react'
import api from '../../services/api'

export default function CustomerDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [customer, setCustomer] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { loadCustomer() }, [id])

  const loadCustomer = async () => {
    try {
      // Get all users and find by ID (since we don't have a single user endpoint for admin)
      const userData = await api.get(`/users/admin/users?limit=100`)
      const found = userData.users.find(u => u._id === id)
      setCustomer(found || null)

      // Try to get orders for this user
      try {
        const orderData = await api.get(`/orders?limit=50`)
        setOrders(orderData.orders.filter(o => o.user?._id === id || String(o.user) === id))
      } catch (_) { /* no orders */ }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">Customer not found</p>
        <Link to="/admin/customers" className="btn-primary mt-4 inline-flex">Back to Customers</Link>
      </div>
    )
  }

  const totalSpent = orders.reduce((sum, o) => sum + (o.totalAmount || o.total || 0), 0)

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/admin/customers')} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Details</h1>
          <p className="text-sm text-gray-500">View customer information and order history</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
            {customer.name?.[0]?.toUpperCase() || '?'}
          </div>
          <h2 className="text-lg font-bold text-gray-900">{customer.name}</h2>
          <p className="text-sm text-gray-500 flex items-center justify-center gap-1 mt-1">
            <Mail className="w-3.5 h-3.5" />
            {customer.email}
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${customer.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
              {customer.role}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-3 flex items-center justify-center gap-1">
            <Calendar className="w-3 h-3" />
            Joined {new Date(customer.createdAt).toLocaleDateString()}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-gray-100">
            <div>
              <p className="text-lg font-bold text-gray-900">{orders.length}</p>
              <p className="text-xs text-gray-400">Orders</p>
            </div>
            <div>
              <p className="text-lg font-bold text-primary-700">${totalSpent.toFixed(0)}</p>
              <p className="text-xs text-gray-400">Spent</p>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">{customer.wishlist?.length || 0}</p>
              <p className="text-xs text-gray-400">Wishlist</p>
            </div>
          </div>
        </div>

        {/* Info + Orders */}
        <div className="lg:col-span-2 space-y-6">
          {/* Addresses */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-600" />
              Saved Addresses ({customer.addresses?.length || 0})
            </h3>
            {(!customer.addresses || customer.addresses.length === 0) ? (
              <p className="text-sm text-gray-400">No saved addresses</p>
            ) : (
              <div className="space-y-3">
                {customer.addresses.map((addr, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                    <p className="font-medium text-gray-900">{addr.firstName} {addr.lastName}</p>
                    <p>{addr.address}, {addr.city}, {addr.state} {addr.zip}</p>
                    {addr.phone && <p className="text-gray-400 text-xs mt-1">{addr.phone}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order History */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-primary-600" />
              <h3 className="font-semibold text-gray-900">Order History ({orders.length})</h3>
            </div>
            {orders.length === 0 ? (
              <div className="p-8 text-center text-gray-400 text-sm">No orders yet</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {orders.map(order => (
                  <Link
                    key={order._id}
                    to={`/admin/orders/${order._id}`}
                    className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-primary-700">{order.orderNumber}</p>
                      <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">${(order.totalAmount || order.total || 0).toFixed(2)}</p>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
