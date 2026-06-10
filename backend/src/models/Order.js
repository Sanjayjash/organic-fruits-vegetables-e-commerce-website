import mongoose from 'mongoose'

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:     { type: String, required: true },
  image:    String,
  price:    { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
})

const shippingAddressSchema = new mongoose.Schema({
  firstName:    { type: String, required: true },
  lastName:     { type: String, required: true },
  email:        { type: String, required: true },
  phone:        String,
  address:      { type: String, required: true },
  city:         { type: String, required: true },
  state:        { type: String, required: true },
  zip:          { type: String, required: true },
  country:      { type: String, default: 'IN' },
  deliveryNote: String,
})

const paymentResultSchema = new mongoose.Schema({
  id:         String,   // razorpay_payment_id
  status:     String,   // created | captured | failed
  updateTime: String,
  email:      String,
})

const orderSchema = new mongoose.Schema(
  {
    user:            { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    orderNumber:     { type: String, unique: true },
    items:           [orderItemSchema],
    shippingAddress: shippingAddressSchema,

    // Payment
    paymentMethod:   { type: String, enum: ['razorpay', 'cod'], default: 'razorpay' },
    paymentResult:   paymentResultSchema,
    isPaid:          { type: Boolean, default: false },
    paidAt:          Date,

    // Pricing
    subtotal:      { type: Number, required: true },
    deliveryFee:   { type: Number, default: 0 },
    taxAmount:     { type: Number, default: 0 },
    discount:      { type: Number, default: 0 },
    totalAmount:   { type: Number, required: true },

    // Status
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
      default: 'pending',
    },
    isDelivered: { type: Boolean, default: false },
    deliveredAt: Date,

    // Promo
    promoCode: { type: String, default: null },
    notes:     String,
  },
  { timestamps: true }
)

// Auto-generate order number
orderSchema.pre('save', async function (next) {
  if (this.orderNumber) return next()
  const count = await mongoose.model('Order').countDocuments()
  this.orderNumber = `GB-${String(count + 1).padStart(6, '0')}`
  next()
})

orderSchema.index({ user: 1, createdAt: -1 })
orderSchema.index({ orderNumber: 1 })
orderSchema.index({ status: 1 })
orderSchema.index({ 'shippingAddress.email': 1 })

export default mongoose.model('Order', orderSchema)
