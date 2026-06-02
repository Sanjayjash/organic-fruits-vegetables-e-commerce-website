import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Lock, CreditCard, Truck, CheckCircle } from 'lucide-react'
import useCartStore from '../store/cartStore'

const STEPS = ['Shipping', 'Payment', 'Review']

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'US',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  saveCard: false,
  deliveryNote: '',
}

export default function CheckoutPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const { items, clearCart } = useCartStore()

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = subtotal >= 50 ? 0 : 4.99
  const tax = subtotal * 0.08
  const total = subtotal + deliveryFee + tax

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validateShipping = () => {
    const req = ['firstName', 'lastName', 'email', 'address', 'city', 'state', 'zip']
    const newErrors = {}
    req.forEach((f) => {
      if (!form[f].trim()) newErrors[f] = 'This field is required'
    })
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePayment = () => {
    const newErrors = {}
    if (!form.cardName.trim()) newErrors.cardName = 'Required'
    if (!form.cardNumber.trim() || form.cardNumber.replace(/\s/g, '').length < 16)
      newErrors.cardNumber = 'Enter a valid 16-digit card number'
    if (!form.expiry.trim()) newErrors.expiry = 'Required'
    if (!form.cvv.trim() || form.cvv.length < 3) newErrors.cvv = 'Enter a valid CVV'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 0 && !validateShipping()) return
    if (step === 1 && !validatePayment()) return
    setStep((s) => Math.min(s + 1, 2))
  }

  const handlePlaceOrder = () => {
    clearCart()
    navigate('/order-success')
  }

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length > 2) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-2xl font-display font-bold text-gray-900 mb-4">Your cart is empty</h1>
        <Link to="/shop" className="btn-primary">Go to Shop</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-display font-bold text-gray-900">Checkout</h1>
          {/* Steps */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
                    i < step
                      ? 'bg-primary-600 text-white'
                      : i === step
                      ? 'bg-primary-700 text-white ring-4 ring-primary-100'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className={`text-sm font-medium hidden sm:block ${
                    i === step ? 'text-primary-700' : 'text-gray-400'
                  }`}
                >
                  {s}
                </span>
                {i < STEPS.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              {/* Step 0: Shipping */}
              {step === 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Truck className="w-5 h-5 text-primary-600" />
                    <h2 className="text-xl font-display font-bold text-gray-900">Shipping Information</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'firstName', label: 'First Name', placeholder: 'John' },
                      { id: 'lastName', label: 'Last Name', placeholder: 'Doe' },
                    ].map(({ id, label, placeholder }) => (
                      <div key={id}>
                        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
                          {label} <span className="text-red-500">*</span>
                        </label>
                        <input
                          id={id}
                          type="text"
                          value={form[id]}
                          onChange={update(id)}
                          placeholder={placeholder}
                          className={`input-field ${errors[id] ? 'border-red-400 focus:ring-red-400' : ''}`}
                        />
                        {errors[id] && <p className="text-xs text-red-500 mt-1">{errors[id]}</p>}
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder="john@example.com"
                        className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder="(555) 000-0000"
                        className="input-field"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                        Street Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="address"
                        type="text"
                        value={form.address}
                        onChange={update('address')}
                        placeholder="123 Main St, Apt 4B"
                        className={`input-field ${errors.address ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="city"
                        type="text"
                        value={form.city}
                        onChange={update('city')}
                        placeholder="Portland"
                        className={`input-field ${errors.city ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                        State <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="state"
                        type="text"
                        value={form.state}
                        onChange={update('state')}
                        placeholder="OR"
                        className={`input-field ${errors.state ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
                    </div>
                    <div>
                      <label htmlFor="zip" className="block text-sm font-medium text-gray-700 mb-1">
                        ZIP Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="zip"
                        type="text"
                        value={form.zip}
                        onChange={update('zip')}
                        placeholder="97201"
                        className={`input-field ${errors.zip ? 'border-red-400 focus:ring-red-400' : ''}`}
                      />
                      {errors.zip && <p className="text-xs text-red-500 mt-1">{errors.zip}</p>}
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <select
                        id="country"
                        value={form.country}
                        onChange={update('country')}
                        className="input-field"
                      >
                        <option value="US">United States</option>
                        <option value="CA">Canada</option>
                        <option value="GB">United Kingdom</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="deliveryNote" className="block text-sm font-medium text-gray-700 mb-1">
                        Delivery Notes (optional)
                      </label>
                      <textarea
                        id="deliveryNote"
                        value={form.deliveryNote}
                        onChange={update('deliveryNote')}
                        placeholder="e.g. Leave at door, ring bell, etc."
                        rows={2}
                        className="input-field resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Payment */}
              {step === 1 && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <CreditCard className="w-5 h-5 text-primary-600" />
                    <h2 className="text-xl font-display font-bold text-gray-900">Payment Details</h2>
                    <div className="ml-auto flex items-center gap-1 text-xs text-gray-400">
                      <Lock className="w-3 h-3" />
                      SSL Secured
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-1">
                        Cardholder Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="cardName"
                        type="text"
                        value={form.cardName}
                        onChange={update('cardName')}
                        placeholder="John Doe"
                        className={`input-field ${errors.cardName ? 'border-red-400' : ''}`}
                      />
                      {errors.cardName && <p className="text-xs text-red-500 mt-1">{errors.cardName}</p>}
                    </div>
                    <div>
                      <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                        Card Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="cardNumber"
                        type="text"
                        value={form.cardNumber}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, cardNumber: formatCardNumber(e.target.value) }))
                        }
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className={`input-field font-mono ${errors.cardNumber ? 'border-red-400' : ''}`}
                      />
                      {errors.cardNumber && <p className="text-xs text-red-500 mt-1">{errors.cardNumber}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-1">
                          Expiry Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="expiry"
                          type="text"
                          value={form.expiry}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, expiry: formatExpiry(e.target.value) }))
                          }
                          placeholder="MM/YY"
                          maxLength={5}
                          className={`input-field font-mono ${errors.expiry ? 'border-red-400' : ''}`}
                        />
                        {errors.expiry && <p className="text-xs text-red-500 mt-1">{errors.expiry}</p>}
                      </div>
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                          CVV <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="cvv"
                          type="text"
                          value={form.cvv}
                          onChange={(e) => {
                            const v = e.target.value.replace(/\D/g, '').slice(0, 4)
                            setForm((f) => ({ ...f, cvv: v }))
                          }}
                          placeholder="123"
                          maxLength={4}
                          className={`input-field font-mono ${errors.cvv ? 'border-red-400' : ''}`}
                        />
                        {errors.cvv && <p className="text-xs text-red-500 mt-1">{errors.cvv}</p>}
                      </div>
                    </div>
                    <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.saveCard}
                        onChange={update('saveCard')}
                        className="w-4 h-4 accent-primary-600"
                      />
                      Save card for future purchases
                    </label>
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-xl flex items-center gap-3 text-sm text-gray-500">
                    <Lock className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    Your payment info is encrypted and never stored on our servers.
                  </div>
                </div>
              )}

              {/* Step 2: Review */}
              {step === 2 && (
                <div>
                  <h2 className="text-xl font-display font-bold text-gray-900 mb-6">Review Your Order</h2>

                  {/* Shipping summary */}
                  <div className="mb-5 p-4 bg-gray-50 rounded-xl text-sm">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-gray-700">Shipping To</p>
                      <button
                        onClick={() => setStep(0)}
                        className="text-xs text-primary-600 hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-gray-600">
                      {form.firstName} {form.lastName} · {form.email}
                    </p>
                    <p className="text-gray-500">
                      {form.address}, {form.city}, {form.state} {form.zip}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="space-y-3 mb-5">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3 items-center">
                        <img
                          src={item.images?.[0]}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-bold text-primary-700">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                {step > 0 ? (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="btn-ghost border border-gray-200"
                  >
                    Back
                  </button>
                ) : (
                  <Link to="/cart" className="btn-ghost border border-gray-200">
                    Back to Cart
                  </Link>
                )}
                {step < 2 ? (
                  <button onClick={handleNext} className="btn-primary">
                    Continue
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button onClick={handlePlaceOrder} className="btn-primary px-8">
                    <Lock className="w-4 h-4" />
                    Place Order · ${total.toFixed(2)}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="font-display font-bold text-lg text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm mb-4 max-h-56 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-gray-600">
                    <span className="truncate max-w-[60%]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold ml-2">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  {deliveryFee === 0
                    ? <span className="text-primary-600 font-semibold">Free</span>
                    : <span>${deliveryFee.toFixed(2)}</span>}
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-primary-700">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
