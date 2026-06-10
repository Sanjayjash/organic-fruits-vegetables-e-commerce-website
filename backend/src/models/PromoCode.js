import mongoose from 'mongoose'

const promoCodeSchema = new mongoose.Schema(
  {
    code:          { type: String, required: true, unique: true, uppercase: true, trim: true },
    type:          { type: String, enum: ['percentage', 'fixed'], required: true },
    value:         { type: Number, required: true, min: 0 },
    minOrderValue: { type: Number, default: 0 },
    maxUses:       { type: Number, default: null },
    usedCount:     { type: Number, default: 0 },
    expiresAt:     { type: Date, default: null },
    isActive:      { type: Boolean, default: true },
    description:   { type: String },
  },
  { timestamps: true }
)

promoCodeSchema.methods.isValid = function (orderSubtotal) {
  if (!this.isActive) return { valid: false, message: 'Promo code is inactive' }
  if (this.expiresAt && this.expiresAt < new Date()) return { valid: false, message: 'Promo code has expired' }
  if (this.maxUses && this.usedCount >= this.maxUses) return { valid: false, message: 'Promo code usage limit reached' }
  if (orderSubtotal < this.minOrderValue) return { valid: false, message: `Minimum order of $${this.minOrderValue} required` }
  return { valid: true }
}

promoCodeSchema.methods.calcDiscount = function (subtotal) {
  if (this.type === 'percentage') return (subtotal * this.value) / 100
  return Math.min(this.value, subtotal)
}

export default mongoose.model('PromoCode', promoCodeSchema)
