import Order from '../models/Order.js'
import Product from '../models/Product.js'
import PromoCode from '../models/PromoCode.js'
import { sendOrderConfirmation } from '../utils/email.js'

// POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod, promoCode } = req.body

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
      if (!promoDoc)
        return res.status(400).json({ success: false, message: 'Invalid promo code' })
      const check = promoDoc.isValid(subtotal)
      if (!check.valid)
        return res.status(400).json({ success: false, message: check.message })
      discount = parseFloat(promoDoc.calcDiscount(subtotal).toFixed(2))
    }

    const totalAmount = parseFloat((subtotal + deliveryFee + taxAmount - discount).toFixed(2))

    const order = await Order.create({
      user:            req.user?._id || null,
      items:           enriched,
      shippingAddress,
      paymentMethod:   paymentMethod || 'card',
      subtotal,
      deliveryFee,
      taxAmount,
      discount,
      promoCode:       promoDoc ? promoDoc.code : null,
      totalAmount,
      status:          'confirmed',
      isPaid:          true,
      paidAt:          new Date(),
    })

    // Decrement stock
    for (const item of enriched)
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })

    // Increment promo usage
    if (promoDoc)
      await PromoCode.findByIdAndUpdate(promoDoc._id, { $inc: { usedCount: 1 } })

    await sendOrderConfirmation(order)
    res.status(201).json({ success: true, order })
  } catch (err) { next(err) }
}

// GET /api/orders/my
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort('-createdAt')
      .populate('items.product', 'name images')
    res.json({ success: true, count: orders.length, orders })
  } catch (err) { next(err) }
}

// GET /api/orders/:id
export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name images slug')
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found' })
    if (req.user.role !== 'admin' && String(order.user) !== String(req.user._id))
      return res.status(403).json({ success: false, message: 'Not authorized' })
    res.json({ success: true, order })
  } catch (err) { next(err) }
}

// GET /api/orders  [Admin]
export const getAllOrders = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1
    const limit = parseInt(req.query.limit) || 20
    const skip  = (page - 1) * limit
    const filter = {}
    if (req.query.status) filter.status = req.query.status

    const [orders, total] = await Promise.all([
      Order.find(filter).sort('-createdAt').skip(skip).limit(limit).populate('user', 'name email'),
      Order.countDocuments(filter),
    ])
    res.json({ success: true, total, page, totalPages: Math.ceil(total / limit), orders })
  } catch (err) { next(err) }
}

// PUT /api/orders/:id/status  [Admin]
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const update = { status }
    if (status === 'delivered') { update.isDelivered = true; update.deliveredAt = new Date() }
    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true })
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found' })
    res.json({ success: true, order })
  } catch (err) { next(err) }
}

// GET /api/orders/admin/stats  [Admin]
export const getOrderStats = async (_req, res, next) => {
  try {
    const [summary] = await Order.aggregate([
      { $group: {
        _id: null,
        totalOrders:    { $sum: 1 },
        totalRevenue:   { $sum: '$totalAmount' },
        avgOrderValue:  { $avg: '$totalAmount' },
        totalDelivered: { $sum: { $cond: ['$isDelivered', 1, 0] } },
      }},
    ])
    const byStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ])
    const last7Days = await Order.aggregate([
      { $match: { createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } } },
      { $group: {
        _id:     { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        orders:  { $sum: 1 },
        revenue: { $sum: '$totalAmount' },
      }},
      { $sort: { _id: 1 } },
    ])
    res.json({ success: true, summary: summary || {}, byStatus, last7Days })
  } catch (err) { next(err) }
}
