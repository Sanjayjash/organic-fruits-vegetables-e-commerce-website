import crypto from 'crypto'
import razorpay from '../config/razorpay.js'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import PromoCode from '../models/PromoCode.js'
import { sendOrderConfirmation } from '../utils/email.js'

/**
 * FLOW:
 * 1. Frontend calls POST /api/payment/create-order with cart items + shipping
 * 2. Backend creates a Razorpay order (amount in paise) and saves a pending Order in DB
 * 3. Frontend opens Razorpay checkout popup with the order_id
 * 4. After successful payment, frontend calls POST /api/payment/verify with payment details
 * 5. Backend verifies the signature, marks order as paid, decrements stock
 */

// POST /api/payment/create-order
export const createRazorpayOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, promoCode } = req.body

    if (!items || items.length === 0)
      return res.status(400).json({ success: false, message: 'No order items' })

    // Validate stock & enrich items
    const enriched = []
    for (const item of items) {
      const product = await Product.findById(item.product)
      if (!product)
        return res.status(404).json({ success: false, message: `Product ${item.product} not found` })
      if (product.stock < item.quantity)
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` })
      enriched.push({
        product:  product._id,
        name:     product.name,
        image:    product.images?.[0] || '',
        price:    product.price,
        quantity: item.quantity,
      })
    }

    // Pricing
    const subtotal    = enriched.reduce((s, i) => s + i.price * i.quantity, 0)
    const deliveryFee = subtotal >= 50 ? 0 : 4.99
    const taxAmount   = parseFloat((subtotal * 0.08).toFixed(2))

    // Promo code
    let discount = 0
    let promoDoc = null
    if (promoCode) {
      promoDoc = await PromoCode.findOne({ code: promoCode.toUpperCase() })
      if (promoDoc) {
        const check = promoDoc.isValid(subtotal)
        if (check.valid) {
          discount = parseFloat(promoDoc.calcDiscount(subtotal).toFixed(2))
        }
      }
    }

    const totalAmount = parseFloat((subtotal + deliveryFee + taxAmount - discount).toFixed(2))

    // Amount in paise (Razorpay uses smallest currency unit)
    // For USD, Razorpay uses cents (multiply by 100)
    const amountInPaise = Math.round(totalAmount * 100)

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount:   amountInPaise,
      currency: 'INR', // Change to 'USD' if using international
      receipt:  `gb_${Date.now()}`,
      notes: {
        customerEmail: shippingAddress?.email || '',
        customerName:  `${shippingAddress?.firstName || ''} ${shippingAddress?.lastName || ''}`,
      },
    })

    // Save pending order in our DB
    const order = await Order.create({
      user:           req.user?._id || null,
      items:          enriched,
      shippingAddress,
      paymentMethod:  'razorpay',
      paymentResult: {
        id:     razorpayOrder.id,
        status: 'created',
      },
      subtotal,
      deliveryFee,
      taxAmount,
      discount,
      promoCode: promoDoc ? promoDoc.code : null,
      totalAmount,
      status:   'pending',
      isPaid:   false,
    })

    res.status(201).json({
      success: true,
      razorpayOrder: {
        id:       razorpayOrder.id,
        amount:   razorpayOrder.amount,
        currency: razorpayOrder.currency,
      },
      orderId:   order._id,
      keyId:     process.env.RAZORPAY_KEY_ID,
    })
  } catch (err) { next(err) }
}

// POST /api/payment/verify
export const verifyPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = req.body

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex')

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: 'Payment verification failed. Invalid signature.',
      })
    }

    // Find and update order
    const order = await Order.findById(orderId)
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found' })

    if (order.isPaid)
      return res.status(400).json({ success: false, message: 'Order already paid' })

    // Mark as paid
    order.isPaid = true
    order.paidAt = new Date()
    order.status = 'confirmed'
    order.paymentResult = {
      id:         razorpay_payment_id,
      status:     'captured',
      updateTime: new Date().toISOString(),
      email:      order.shippingAddress?.email,
    }
    await order.save()

    // Decrement stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
    }

    // Increment promo usage
    if (order.promoCode) {
      await PromoCode.findOneAndUpdate(
        { code: order.promoCode },
        { $inc: { usedCount: 1 } }
      )
    }

    // Send email confirmation
    await sendOrderConfirmation(order)

    res.json({
      success: true,
      message: 'Payment verified successfully',
      order: {
        _id:         order._id,
        orderNumber: order.orderNumber,
        totalAmount: order.totalAmount,
        status:      order.status,
      },
    })
  } catch (err) { next(err) }
}

// GET /api/payment/key — return Razorpay key_id to frontend
export const getRazorpayKey = (_req, res) => {
  res.json({
    success: true,
    keyId: process.env.RAZORPAY_KEY_ID,
  })
}
