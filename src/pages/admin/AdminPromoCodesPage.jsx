import { useState, useEffect } from 'react'
import { Plus, Trash2, Tag, Pencil, X } from 'lucide-react'
import api from '../../services/api'

const emptyPromo = { code: '', type: 'percentage', value: '', minOrderValue: '', maxUses: '', description: '', isActive: true }

export default function AdminPromoCodesPage() {
  const [promos, setPromos] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(emptyPromo)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => { loadPromos() }, [])

  const loadPromos = async () => {
    setLoading(true)
    try {
      const data = await api.get('/promo')
      setPromos(data.promos)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => { setForm(emptyPromo); setEditId(null); setShowForm(true); setError('') }
  const openEdit = (promo) => {
    setForm({
      code: promo.code, type: promo.type,
      value: promo.value, minOrderValue: promo.minOrderValue || '',
      maxUses: promo.maxUses || '', description: promo.description || '',
      isActive: promo.isActive,
    })
    setEditId(promo._id)
    setShowForm(true)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const payload = {
      code:          form.code.toUpperCase(),
      type:          form.type,
      value:         parseFloat(form.value),
      minOrderValue: form.minOrderValue ? parseFloat(form.minOrderValue) : 0,
      maxUses:       form.maxUses ? parseInt(form.maxUses) : null,
      description:   form.description,
      isActive:      form.isActive,
    }
    try {
      if (editId) {
        await api.put(`/promo/${editId}`, payload)
      } else {
        await api.post('/promo', payload)
      }
      setShowForm(false)
      loadPromos()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id, code) => {
    if (!window.confirm(`Delete promo "${code}"?`)) return
    try {
      await api.delete(`/promo/${id}`)
      setPromos(promos.filter(p => p._id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  const update = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(f => ({ ...f, [field]: val }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Promo Codes</h1>
          <p className="text-sm text-gray-500">Create and manage discount codes</p>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm">
          <Plus className="w-4 h-4" />
          New Code
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">{editId ? 'Edit' : 'Create'} Promo Code</h2>
            <button onClick={() => setShowForm(false)} className="p-1 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
          </div>
          {error && <div className="p-3 mb-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Code *</label>
              <input value={form.code} onChange={update('code')} className="input-field uppercase font-mono" required placeholder="SUMMER20" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
              <select value={form.type} onChange={update('type')} className="input-field">
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Value * ({form.type === 'percentage' ? '%' : '$'})</label>
              <input type="number" step="0.01" value={form.value} onChange={update('value')} className="input-field" required placeholder="10" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Min Order Value ($)</label>
              <input type="number" step="0.01" value={form.minOrderValue} onChange={update('minOrderValue')} className="input-field" placeholder="0" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Uses</label>
              <input type="number" value={form.maxUses} onChange={update('maxUses')} className="input-field" placeholder="Unlimited" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <input value={form.description} onChange={update('description')} className="input-field" placeholder="10% off first order" />
            </div>
            <div className="sm:col-span-2 flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isActive} onChange={update('isActive')} className="w-4 h-4 accent-primary-600" />
                <span className="text-sm text-gray-700">Active</span>
              </label>
              <button type="submit" disabled={saving} className="btn-primary text-sm">
                {saving ? 'Saving...' : editId ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center"><div className="w-6 h-6 border-3 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto" /></div>
        ) : promos.length === 0 ? (
          <div className="p-12 text-center">
            <Tag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No promo codes yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left bg-gray-50">
                  <th className="px-4 py-3 font-medium text-gray-500">Code</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Type</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Value</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Min Order</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Used</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Status</th>
                  <th className="px-4 py-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {promos.map((p) => (
                  <tr key={p._id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono font-bold text-primary-700">{p.code}</td>
                    <td className="px-4 py-3 capitalize text-gray-600">{p.type}</td>
                    <td className="px-4 py-3 font-semibold">
                      {p.type === 'percentage' ? `${p.value}%` : `$${p.value}`}
                    </td>
                    <td className="px-4 py-3 text-gray-500">${p.minOrderValue || 0}</td>
                    <td className="px-4 py-3 text-gray-500">
                      {p.usedCount || 0}{p.maxUses ? `/${p.maxUses}` : ''}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(p)} className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50"><Pencil className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(p._id, p.code)} className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
