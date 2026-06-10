import Review from '../models/Review.js'
import Product from '../models/Product.js'
import Order from '../models/Order.js'

// GET /api/products/:id/reviews
export const getProductReviews = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1
    const limit = parseInt(req.query.limit) || 10
    const skip  = (page - 1) * limit
    const [reviews, total] = await Promise.all([
      Review.find({ product: req.params.id })
        .populate('user', 'name')
        .sort('-createdAt')
        .skip(skip).limit(limit),
      Review.countDocuments({ product: req.params.id }),
    ])
    res.json({ success: true, total, page, totalPages: Math.ceil(total / limit), reviews })
  } catch (err) { next(err) }
}

// POST /api/products/:id/reviews
export const createReview = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product)
      return res.status(404).json({ success: false, message: 'Product not found' })

    const existing = await Review.findOne({ product: product._id, user: req.user._id })
    if (existing)
      return res.status(409).json({ success: false, message: 'You have already reviewed this product' })

    const hasPurchased = await Order.findOne({
      user: req.user._id,
      'items.product': product._id,
      isPaid: true,
    })

    const review = await Review.create({
      product:  product._id,
      user:     req.user._id,
      name:     req.user.name,
      rating:   req.body.rating,
      title:    req.body.title,
      comment:  req.body.comment,
      verified: !!hasPurchased,
    })
    res.status(201).json({ success: true, review })
  } catch (err) { next(err) }
}

// DELETE /api/reviews/:id
export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id)
    if (!review)
      return res.status(404).json({ success: false, message: 'Review not found' })
    if (req.user.role !== 'admin' && String(review.user) !== String(req.user._id))
      return res.status(403).json({ success: false, message: 'Not authorized' })
    await review.deleteOne()
    res.json({ success: true, message: 'Review deleted' })
  } catch (err) { next(err) }
}
