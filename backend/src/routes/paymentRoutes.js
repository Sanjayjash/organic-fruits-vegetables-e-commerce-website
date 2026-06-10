import { Router } from 'express'
import { body } from 'express-validator'
import { validate } from '../middleware/validate.js'
import { optionalAuth } from '../middleware/auth.js'
import {
  createRazorpayOrder,
  verifyPayment,
  getRazorpayKey,
} from '../controllers/paymentController.js'

const router = Router()

// Get Razorpay key for frontend
router.get('/key', getRazorpayKey)

// Create Razorpay order (guest checkout supported)
router.post('/create-order',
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
    body('shippingAddress.zip').notEmpty().withMessage('ZIP required'),
  ],
  validate,
  createRazorpayOrder
)

// Verify payment after Razorpay checkout popup completes
router.post('/verify',
  [
    body('razorpay_order_id').notEmpty().withMessage('Razorpay order ID required'),
    body('razorpay_payment_id').notEmpty().withMessage('Razorpay payment ID required'),
    body('razorpay_signature').notEmpty().withMessage('Signature required'),
    body('orderId').notEmpty().withMessage('Order ID required'),
  ],
  validate,
  verifyPayment
)

export default router
