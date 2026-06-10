import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User',    required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    title:   { type: String, trim: true },
    comment: { type: String, required: true, trim: true },
    verified: { type: Boolean, default: false }, // purchased verified
  },
  { timestamps: true }
)

// One review per user per product
reviewSchema.index({ product: 1, user: 1 }, { unique: true })

// After save/remove — recalculate product rating
async function recalcRating(productId) {
  const Product = mongoose.model('Product')
  const stats = await mongoose.model('Review').aggregate([
    { $match: { product: productId } },
    { $group: { _id: '$product', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
  ])
  if (stats.length > 0) {
    await Product.findByIdAndUpdate(productId, {
      rating:      Math.round(stats[0].avgRating * 10) / 10,
      reviewCount: stats[0].count,
    })
  } else {
    await Product.findByIdAndUpdate(productId, { rating: 0, reviewCount: 0 })
  }
}

reviewSchema.post('save',   function () { recalcRating(this.product) })
reviewSchema.post('remove', function () { recalcRating(this.product) })

export default mongoose.model('Review', reviewSchema)
