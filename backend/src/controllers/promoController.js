import PromoCode from '../models/PromoCode.js'

// POST /api/promo/validate
export const validatePromo = async (req, res, next) => {
  try {
    const { code, subtotal } = req.body
    const promo = await PromoCode.findOne({ code: code?.toUpperCase() })
    if (!promo)
      return res.status(404).json({ success: false, message: 'Promo code not found' })
    const check = promo.isValid(subtotal || 0)
    if (!check.valid)
      return res.status(400).json({ success: false, message: check.message })
    const discount = promo.calcDiscount(subtotal || 0)
    res.json({
      success: true,
      promo: { code: promo.code, type: promo.type, value: promo.value, description: promo.description },
      discount: parseFloat(discount.toFixed(2)),
    })
  } catch (err) { next(err) }
}

// GET /api/admin/promos  [Admin]
export const getAllPromos = async (_req, res, next) => {
  try {
    const promos = await PromoCode.find().sort('-createdAt')
    res.json({ success: true, promos })
  } catch (err) { next(err) }
}

// POST /api/admin/promos  [Admin]
export const createPromo = async (req, res, next) => {
  try {
    const promo = await PromoCode.create(req.body)
    res.status(201).json({ success: true, promo })
  } catch (err) { next(err) }
}

// PUT /api/admin/promos/:id  [Admin]
export const updatePromo = async (req, res, next) => {
  try {
    const promo = await PromoCode.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!promo) return res.status(404).json({ success: false, message: 'Promo not found' })
    res.json({ success: true, promo })
  } catch (err) { next(err) }
}

// DELETE /api/admin/promos/:id  [Admin]
export const deletePromo = async (req, res, next) => {
  try {
    await PromoCode.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Promo code deleted' })
  } catch (err) { next(err) }
}
