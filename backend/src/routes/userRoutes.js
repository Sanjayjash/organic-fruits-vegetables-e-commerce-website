import { Router } from 'express'
import { protect, authorize } from '../middleware/auth.js'
import {
  getWishlist, toggleWishlist,
  getAddresses, addAddress, deleteAddress,
  getAllUsers, updateUser, deleteUser,
} from '../controllers/userController.js'

const router = Router()

// Wishlist
router.get('/wishlist',                protect, getWishlist)
router.post('/wishlist/:productId',    protect, toggleWishlist)

// Addresses
router.get('/addresses',               protect, getAddresses)
router.post('/addresses',              protect, addAddress)
router.delete('/addresses/:addressId', protect, deleteAddress)

// Admin — user management
router.get('/admin/users',             protect, authorize('admin'), getAllUsers)
router.put('/admin/users/:id',         protect, authorize('admin'), updateUser)
router.delete('/admin/users/:id',      protect, authorize('admin'), deleteUser)

export default router
