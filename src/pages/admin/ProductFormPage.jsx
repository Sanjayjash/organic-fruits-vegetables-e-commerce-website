import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Save, Upload, X as XIcon } from 'lucide-react'
import api from '../../services/api'

const emptyProduct = {
  name: '', slug: '', category: 'fruits', price: '',
  originalPrice: '', unit: '', weight: '', stock: '',
  badge: '', badgeType: '', description: '', benefits: '',
  origin: '', certifications: '', images: '', featured: false,
  contents: '',
}

export default function ProductFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const [form, setForm] = useState(emptyProduct)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit) loadProduct()
  }, [id])

  const loadProduct = async () => {
    setLoading(true)
    try {
      const data = await api.get(`/products/${id}`)
      const p = data.product
      setForm({
        name: p.name || '',
        slug: p.slug || '',
        category: p.category || 'fruits',
        price: p.price || '',
        originalPrice: p.originalPrice || '',
        unit: p.unit || '',
        weight: p.weight || '',
        stock: p.stock || '',
        badge: p.badge || '',
        badgeType: p.badgeType || '',
        description: p.description || '',
        benefits: (p.benefits || []).join(', '),
        origin: p.origin || '',
        certifications: (p.certifications || []).join(', '),
        images: (p.images || []).join('\n'),
        featured: p.featured || false,
        contents: (p.contents || []).join(', '),
      })
    } catch (err) {
      setError('Product not found')
    } finally {
      setLoading(false)
    }
  }

  const update = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: val }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      name:           form.name,
      slug:           form.slug || form.name.toLowerCase().replace(/\s+/g, '-'),
      category:       form.category,
      price:          parseFloat(form.price),
      originalPrice:  form.originalPrice ? parseFloat(form.originalPrice) : null,
      unit:           form.unit,
      weight:         form.weight,
      stock:          parseInt(form.stock) || 0,
      badge:          form.badge || null,
      badgeType:      form.badgeType || null,
      description:    form.description,
      benefits:       form.benefits.split(',').map(s => s.trim()).filter(Boolean),
      origin:         form.origin,
      certifications: form.certifications.split(',').map(s => s.trim()).filter(Boolean),
      images:         form.images.split('\n').map(s => s.trim()).filter(Boolean),
      featured:       form.featured,
      contents:       form.contents.split(',').map(s => s.trim()).filter(Boolean),
    }

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, payload)
      } else {
        await api.post('/products', payload)
      }
      navigate('/admin/products')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-8 text-center"><div className="w-6 h-6 border-3 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" /></div>
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/products" className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Product' : 'New Product'}
          </h1>
          <p className="text-sm text-gray-500">{isEdit ? 'Update product details' : 'Add a new organic product'}</p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
            <input value={form.name} onChange={update('name')} className="input-field" required placeholder="Organic Honeycrisp Apples" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
            <input value={form.slug} onChange={update('slug')} className="input-field" placeholder="organic-honeycrisp-apples" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select value={form.category} onChange={update('category')} className="input-field">
              <option value="fruits">Fruits</option>
              <option value="vegetables">Vegetables</option>
              <option value="herbs">Herbs & Greens</option>
              <option value="seasonal">Seasonal</option>
              <option value="bundles">Bundles</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price *</label>
            <input type="number" step="0.01" value={form.price} onChange={update('price')} className="input-field" required placeholder="4.99" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Original Price (if on sale)</label>
            <input type="number" step="0.01" value={form.originalPrice} onChange={update('originalPrice')} className="input-field" placeholder="6.99" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Unit *</label>
            <input value={form.unit} onChange={update('unit')} className="input-field" required placeholder="per lb" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Weight</label>
            <input value={form.weight} onChange={update('weight')} className="input-field" placeholder="1 lb bag" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <input type="number" value={form.stock} onChange={update('stock')} className="input-field" placeholder="50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Badge Text</label>
            <input value={form.badge} onChange={update('badge')} className="input-field" placeholder="Best Seller, Sale, New..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Badge Type</label>
            <select value={form.badgeType} onChange={update('badgeType')} className="input-field">
              <option value="">None</option>
              <option value="green">Green</option>
              <option value="orange">Orange</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Origin</label>
            <input value={form.origin} onChange={update('origin')} className="input-field" placeholder="Washington State, USA" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={form.description} onChange={update('description')} className="input-field resize-none" rows={3} placeholder="Product description..." />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Benefits (comma-separated)</label>
            <input value={form.benefits} onChange={update('benefits')} className="input-field" placeholder="Rich in fiber, High in Vitamin C, Non-GMO" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Certifications (comma-separated)</label>
            <input value={form.certifications} onChange={update('certifications')} className="input-field" placeholder="USDA Organic, Non-GMO Project" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URLs (one per line) or upload below</label>
            <textarea value={form.images} onChange={update('images')} className="input-field resize-none font-mono text-xs" rows={3} placeholder="https://images.unsplash.com/..." />
            {/* Image Upload */}
            <div className="mt-3">
              <label className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-colors">
                <Upload className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Upload images (max 5MB each, JPEG/PNG/WebP)</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={async (e) => {
                    const files = e.target.files
                    if (!files.length) return
                    const formData = new FormData()
                    Array.from(files).forEach(f => formData.append('images', f))
                    try {
                      const token = localStorage.getItem('greenbasket-token')
                      const res = await fetch(
                        (import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/upload/multiple',
                        { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: formData }
                      )
                      const data = await res.json()
                      if (data.success) {
                        const urls = data.images.map(i => i.url).join('\n')
                        setForm(f => ({ ...f, images: f.images ? f.images + '\n' + urls : urls }))
                      } else {
                        alert(data.message || 'Upload failed')
                      }
                    } catch (err) {
                      alert('Upload failed: ' + err.message)
                    }
                    e.target.value = ''
                  }}
                />
              </label>
            </div>
            {/* Image previews */}
            {form.images && (
              <div className="flex flex-wrap gap-2 mt-3">
                {form.images.split('\n').filter(Boolean).map((url, i) => (
                  <div key={i} className="relative group">
                    <img src={url.trim()} alt="" className="w-16 h-16 rounded-lg object-cover border border-gray-200" />
                    <button
                      type="button"
                      onClick={() => {
                        const imgs = form.images.split('\n').filter((_, idx) => idx !== i).join('\n')
                        setForm(f => ({ ...f, images: imgs }))
                      }}
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <XIcon className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Bundle Contents (comma-separated, optional)</label>
            <input value={form.contents} onChange={update('contents')} className="input-field" placeholder="Broccoli, Spinach, Carrots..." />
          </div>
          <div className="sm:col-span-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={update('featured')} className="w-4 h-4 accent-primary-600" />
              <span className="text-sm font-medium text-gray-700">Featured product (shown on homepage)</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <Link to="/admin/products" className="btn-ghost border border-gray-200">Cancel</Link>
          <button type="submit" disabled={saving} className="btn-primary">
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </button>
        </div>
      </form>
    </div>
  )
}
