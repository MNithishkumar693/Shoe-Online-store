import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminColors() {
  const [colors, setColors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [formData, setFormData] = useState({ name: '', hex: '#000000', surcharge: 0 })

  useEffect(() => {
    loadColors()
  }, [])

  const loadColors = async () => {
    try {
      const res = await axios.get('/api/admin/colors', { withCredentials: true })
      setColors(res.data)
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
        await axios.patch(`/api/admin/colors/${editing._id}`, formData, { withCredentials: true })
      } else {
        await axios.post('/api/admin/colors', formData, { withCredentials: true })
      }
      loadColors()
      setShowForm(false)
      setEditing(null)
      setFormData({ name: '', hex: '#000000', surcharge: 0 })
    } catch (err) {
      alert('Error saving color')
    }
  }

  const handleEdit = (c: any) => {
    setEditing(c)
    setFormData({ name: c.name, hex: c.hex, surcharge: c.surcharge || 0 })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this color?')) return
    try {
      await axios.delete(`/api/admin/colors/${id}`, { withCredentials: true })
      loadColors()
    } catch (err) {
      alert('Error deleting color')
    }
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Colors</h2>
        <button
          onClick={() => { setShowForm(true); setEditing(null); setFormData({ name: '', hex: '#000000', surcharge: 0 }) }}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Add Color
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">{editing ? 'Edit' : 'Add'} Color</h3>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Hex Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.hex}
                  onChange={e => setFormData({ ...formData, hex: e.target.value })}
                  className="h-10 w-20 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  value={formData.hex}
                  onChange={e => setFormData({ ...formData, hex: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  pattern="^#[0-9a-fA-F]{6}$"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Surcharge</label>
              <input
                type="number"
                value={formData.surcharge}
                onChange={e => setFormData({ ...formData, surcharge: Number(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                min={0}
                step={0.01}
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Color</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hex</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Surcharge</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {colors.map(c => (
              <tr key={c._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-8 h-8 rounded border border-gray-300" style={{ backgroundColor: c.hex }} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{c.hex}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${c.surcharge || 0}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button onClick={() => handleEdit(c)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(c._id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

