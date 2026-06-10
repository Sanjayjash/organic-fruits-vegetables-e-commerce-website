import path from 'path'
import fs from 'fs'

// POST /api/upload
export const uploadImage = (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' })
    }
    // Return the public URL
    const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
    res.status(201).json({
      success: true,
      url,
      filename: req.file.filename,
    })
  } catch (err) { next(err) }
}

// POST /api/upload/multiple
export const uploadMultipleImages = (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No files uploaded' })
    }
    const urls = req.files.map(file => ({
      url: `${req.protocol}://${req.get('host')}/uploads/${file.filename}`,
      filename: file.filename,
    }))
    res.status(201).json({ success: true, images: urls })
  } catch (err) { next(err) }
}

// DELETE /api/upload/:filename
export const deleteImage = (req, res, next) => {
  try {
    const filePath = path.join(process.cwd(), 'uploads', req.params.filename)
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
    }
    res.json({ success: true, message: 'Image deleted' })
  } catch (err) { next(err) }
}
