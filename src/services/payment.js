import api from './api'

/**
 * Load Razorpay script dynamically
 */
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.id = 'razorpay-script'
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

/**
 * Initiate Razorpay payment flow
 * @param {Object} params
 * @param {Array} params.items - Cart items [{ product: id, quantity }]
 * @param {Object} params.shippingAddress - Shipping details
 * @param {string|null} params.promoCode - Optional promo code
 * @param {Function} params.onSuccess - Called with verified order data
 * @param {Function} params.onError - Called with error message
 */
export async function initiateRazorpayPayment({
  items,
  shippingAddress,
  promoCode,
  onSuccess,
  onError,
}) {
  try {
    // 1. Load Razorpay SDK
    const scriptLoaded = await loadRazorpayScript()
    if (!scriptLoaded) {
      onError('Failed to load Razorpay. Check your internet connection.')
      return
    }

    // 2. Create order on backend
    const orderData = await api.post('/payment/create-order', {
      items,
      shippingAddress,
      promoCode: promoCode || undefined,
    })

    const { razorpayOrder, orderId, keyId } = orderData

    // 3. Open Razorpay checkout popup
    const options = {
      key:      keyId,
      amount:   razorpayOrder.amount,
      currency: razorpayOrder.currency,
      name:     'GreenBasket',
      description: 'Fresh Organic Produce',
      image:    '/favicon.svg',
      order_id: razorpayOrder.id,
      prefill: {
        name:    `${shippingAddress.firstName} ${shippingAddress.lastName}`,
        email:   shippingAddress.email,
        contact: shippingAddress.phone || '',
      },
      notes: {
        orderId: orderId,
      },
      theme: {
        color: '#16a34a',
      },
      handler: async function (response) {
        try {
          // 4. Verify payment on backend
          const verifyData = await api.post('/payment/verify', {
            razorpay_order_id:   response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature:  response.razorpay_signature,
            orderId:             orderId,
          })
          onSuccess(verifyData.order)
        } catch (err) {
          onError(err.message || 'Payment verification failed')
        }
      },
      modal: {
        ondismiss: function () {
          onError('Payment cancelled by user')
        },
      },
    }

    const rzp = new window.Razorpay(options)
    rzp.on('payment.failed', function (response) {
      onError(`Payment failed: ${response.error.description}`)
    })
    rzp.open()
  } catch (err) {
    onError(err.message || 'Failed to initiate payment')
  }
}
