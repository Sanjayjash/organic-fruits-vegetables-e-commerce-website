import { Router } from 'express'
import { body } from 'express-validator'
import { validate } from '../middleware/validate.js'
import { protect, optionalAuth, authorize } from '../middleware/auth.js'
import {
  createOrder, getMyOrders, getOrder,
  getAllOrders, updateOrderStatus, getOrderStats,
} from '../controllers/orderController.js'

const router = Router()

// Guest checkout supported via optionalAuth
router.post('/',
  optionalAuth,
  [
    body('items').isArray({ min: 1 }).withMessage('Order must have at least one item'),
    body('items.*.product').notEmpty().withMessage('Product ID required'),
    body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
    body('shippingAddress.firstName').notEmpty().withMessage('First name required'),
    body('shippingAddress.lastName').notEmpty().withMessage('Last name required'),
    body('shippingAddress.email').isEmail().withMessage('Valid email required'),
    body('shippingAddress.address').notEmpty().withMessage('Address required'),
    body('shippingAddress.city').notEmpty().withMessage('City required'),
    body('shippingAddress.state').notEmpty().withMessage('State required'),
    body('shippingAddress.zip').notEmpty().withMessage('ZIP code required'),
  ],
  validate, createOrder
)

// Auth required
router.get('/my',               protect, getMyOrders)
router.get('/admin/stats',      protect, authorize('admin'), getOrderStats)
router.get('/',                 protect, authorize('admin'), getAllOrders)
router.get('/:id',              protect, getOrder)
router.put('/:id/status',       protect, authorize('admin'), updateOrderStatus)

export default router
