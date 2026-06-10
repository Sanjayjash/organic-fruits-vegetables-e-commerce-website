import { Router } from 'express'
import { body } from 'express-validator'
import { validate } from '../middleware/validate.js'
import { protect, authorize } from '../middleware/auth.js'
import {
  getProducts, getFeaturedProducts, getCategories,
  getProduct, getProductBySlug, getRelatedProducts,
  createProduct, updateProduct, deleteProduct,
} from '../controllers/productController.js'
import { getProductReviews, createReview, deleteReview } from '../controllers/reviewController.js'

const router = Router()

// Public
router.get('/',             getProducts)
router.get('/featured',     getFeaturedProducts)
router.get('/categories',   getCategories)
router.get('/slug/:slug',   getProductBySlug)
router.get('/:id/related',  getRelatedProducts)
router.get('/:id/reviews',  getProductReviews)
router.get('/:id',          getProduct)

// Auth — add review
router.post('/:id/reviews',
  protect,
  [
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be 1–5'),
    body('comment').trim().notEmpty().withMessage('Comment is required'),
  ],
  validate, createReview
)

// Admin — products CRUD
router.post('/',
  protect, authorize('admin'),
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('slug').trim().notEmpty().withMessage('Slug is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('price').isFloat({ min: 0 }).withMessage('Valid price required'),
    body('unit').notEmpty().withMessage('Unit is required'),
  ],
  validate, createProduct
)
router.put('/:id',    protect, authorize('admin'), updateProduct)
router.delete('/:id', protect, authorize('admin'), deleteProduct)

// Admin / owner — delete review
router.delete('/reviews/:id', protect, deleteReview)

export default router
