import User from '../models/User.js'
import Product from '../models/Product.js'

// GET /api/users/wishlist
export const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist')
    res.json({ success: true, wishlist: user.wishlist })
  } catch (err) { next(err) }
}

// POST /api/users/wishlist/:productId
export const toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params
    const product = await Product.findById(productId)
    if (!product)
      return res.status(404).json({ success: false, message: 'Product not found' })
    const user   = await User.findById(req.user._id)
    const isIn   = user.wishlist.some(id => String(id) === productId)
    const update = isIn ? { $pull: { wishlist: productId } } : { $addToSet: { wishlist: productId } }
    await User.findByIdAndUpdate(req.user._id, update)
    res.json({ success: true, wishlisted: !isIn })
  } catch (err) { next(err) }
}

// GET /api/users/addresses
export const getAddresses = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('addresses')
    res.json({ success: true, addresses: user.addresses })
  } catch (err) { next(err) }
}

// POST /api/users/addresses
export const addAddress = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $push: { addresses: req.body } },
      { new: true }
    ).select('addresses')
    res.status(201).json({ success: true, addresses: user.addresses })
  } catch (err) { next(err) }
}

// DELETE /api/users/addresses/:addressId
export const deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { addresses: { _id: req.params.addressId } } },
      { new: true }
    ).select('addresses')
    res.json({ success: true, addresses: user.addresses })
  } catch (err) { next(err) }
}

// GET /api/admin/users  [Admin]
export const getAllUsers = async (req, res, next) => {
  try {
    const page  = parseInt(req.query.page)  || 1
    const limit = parseInt(req.query.limit) || 20
    const [users, total] = await Promise.all([
      User.find().sort('-createdAt').skip((page - 1) * limit).limit(limit),
      User.countDocuments(),
    ])
    res.json({ success: true, total, page, users })
  } catch (err) { next(err) }
}

// PUT /api/admin/users/:id  [Admin]
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!user) return res.status(404).json({ success: false, message: 'User not found' })
    res.json({ success: true, user })
  } catch (err) { next(err) }
}

// DELETE /api/admin/users/:id  [Admin]
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)
    if (!user) return res.status(404).json({ success: false, message: 'User not found' })
    res.json({ success: true, message: 'User deleted' })
  } catch (err) { next(err) }
}
