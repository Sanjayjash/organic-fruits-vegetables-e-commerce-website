import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: {
      type: String,
      required: true,
      enum: ['fruits', 'vegetables', 'herbs', 'seasonal', 'bundles'],
    },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, default: null },
    unit: { type: String, required: true },
    weight: { type: String },
    stock: { type: Number, default: 0, min: 0 },
    badge: { type: String, default: null },
    badgeType: { type: String, enum: ['green', 'orange', null], default: null },
    description: { type: String },
    benefits: [String],
    origin: { type: String },
    certifications: [String],
    images: [String],
    featured: { type: Boolean, default: false },
    contents: [String], // for bundles
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
)

productSchema.index({ category: 1, featured: 1 })
productSchema.index({ slug: 1 })
productSchema.index({ name: 'text', description: 'text' })

export default mongoose.model('Product', productSchema)
