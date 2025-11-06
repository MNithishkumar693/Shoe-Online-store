import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminMaterials() {
  const [materials, setMaterials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [formData, setFormData] = useState({ name: '', code: '', family: '', tier: 'standard', baseMultiplier: 1 })

  useEffect(() => {
    loadMaterials()
  }, [])

  const loadMaterials = async () => {
    try {
      const res = await axios.get('/api/admin/materials', { withCredentials: true })
      setMaterials(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editing) {
        await axios.patch(`/api/admin/materials/${editing._id}`, formData, { withCredentials: true })
      } else {
        await axios.post('/api/admin/materials', formData, { withCredentials: true })
      }
      loadMaterials()
      setShowForm(false)
      setEditing(null)
      setFormData({ name: '', code: '', family: '', tier: 'standard', baseMultiplier: 1 })
    } catch (err) {
      alert('Error saving material')
    }
  }

  const handleEdit = (m: any) => {
    setEditing(m)
    setFormData({ name: m.name, code: m.code, family: m.family, tier: m.tier || 'standard', baseMultiplier: m.baseMultiplier || 1 })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this material?')) return
    try {
      await axios.delete(`/api/admin/materials/${id}`, { withCredentials: true })
      loadMaterials()
    } catch (err) {
      alert('Error deleting material')
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Materials</h2>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setFormData({ name: '', code: '', family: '', tier: 'standard', baseMultiplier: 1 }) }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Add Material
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">{editing ? 'Edit' : 'Add'} Material</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Code</label>
              <input
                type="text"
                value={formData.code}
                onChange={e => setFormData({ ...formData, code: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Family</label>
              <input
                type="text"
                value={formData.family}
                onChange={e => setFormData({ ...formData, family: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tier</label>
              <select
                value={formData.tier}
                onChange={e => setFormData({ ...formData, tier: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="standard">Standard</option>
                <option value="premium">Premium</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Base Multiplier</label>
              <input
                type="number"
                value={formData.baseMultiplier}
                onChange={e => setFormData({ ...formData, baseMultiplier: Number(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                required
                min={0}
                step={0.1}
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                Save
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditing(null) }} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Family</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tier</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Multiplier</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {materials.map(m => (
              <tr key={m._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{m.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.code}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.family}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.tier}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.baseMultiplier}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button onClick={() => handleEdit(m)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(m._id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

