import Product from '../models/Product.js'
import { APIFeatures } from '../utils/apiFeatures.js'

// GET /api/products
export const getProducts = async (req, res, next) => {
  try {
    const features = new APIFeatures(Product.find(), req.query)
      .filter()
      .search(['name', 'description', 'category'])
      .sort()
      .paginate(12)

    const [products, total] = await Promise.all([
      features.query,
      new APIFeatures(Product.find(), req.query).filter().search(['name', 'description', 'category']).query.countDocuments(),
    ])

    res.json({
      success: true,
      count: products.length,
      total,
      page:       features.page,
      totalPages: Math.ceil(total / features.limit),
      products,
    })
  } catch (err) { next(err) }
}

// GET /api/products/featured
export const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ featured: true }).limit(8).sort('-createdAt')
    res.json({ success: true, products })
  } catch (err) { next(err) }
}

// GET /api/products/categories
export const getCategories = async (_req, res, next) => {
  try {
    const cats = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ])
    res.json({ success: true, categories: cats })
  } catch (err) { next(err) }
}

// GET /api/products/:id
export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
    res.json({ success: true, product })
  } catch (err) { next(err) }
}

// GET /api/products/slug/:slug
export const getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
    res.json({ success: true, product })
  } catch (err) { next(err) }
}

// GET /api/products/:id/related
export const getRelatedProducts = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' })

    const related = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    }).limit(4)

    res.json({ success: true, products: related })
  } catch (err) { next(err) }
}

// POST /api/products  [Admin]
export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({ success: true, product })
  } catch (err) { next(err) }
}

// PUT /api/products/:id  [Admin]
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    })
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
    res.json({ success: true, product })
  } catch (err) { next(err) }
}

// DELETE /api/products/:id  [Admin]
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
    res.json({ success: true, message: 'Product deleted' })
  } catch (err) { next(err) }
}
