import { Router } from 'express'
import { protect, authorize } from '../middleware/auth.js'
import {
  validatePromo,
  getAllPromos, createPromo, updatePromo, deletePromo,
} from '../controllers/promoController.js'

const router = Router()

// Public — validate a promo code at checkout
router.post('/validate', validatePromo)

// Admin — manage promo codes
router.get('/',       protect, authorize('admin'), getAllPromos)
router.post('/',      protect, authorize('admin'), createPromo)
router.put('/:id',    protect, authorize('admin'), updatePromo)
router.delete('/:id', protect, authorize('admin'), deletePromo)

export default router
