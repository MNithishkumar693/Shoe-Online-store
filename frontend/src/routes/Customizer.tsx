import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useSelector } from 'react-redux'

type ZoneKey = 'toeBox'|'upper'|'tongue'|'heel'|'outsole'|'laces'|'lining'

export default function Customizer() {
  const { id: productId } = useParams()
  const navigate = useNavigate()
  const user = useSelector((state: any) => state.auth.user)
  const [materials, setMaterials] = useState<any[]>([])
  const [colors, setColors] = useState<any[]>([])
  const [size, setSize] = useState<number>(9)
  const [selectedZone, setSelectedZone] = useState<ZoneKey>('upper')
  const [quantity, setQuantity] = useState(1)
  const [designName, setDesignName] = useState('')
  const [price, setPrice] = useState<number | null>(null)
  const defaultZones = useMemo(() => (['toeBox','upper','tongue','heel','outsole','laces','lining'] as ZoneKey[]), [])
  const [zones, setZones] = useState<Record<string, { materialId?: string; colorId?: string }>>({})

  useEffect(() => {
    axios.get('/api/products/catalog/materials').then(r => setMaterials(r.data)).catch(()=>{})
    axios.get('/api/products/catalog/colors').then(r => setColors(r.data)).catch(()=>{})
  }, [])

  function updateZone(partial: { materialId?: string; colorId?: string }) {
    setZones(prev => ({ ...prev, [selectedZone]: { ...prev[selectedZone], ...partial } }))
    setPrice(null)
  }

  async function calculatePrice() {
    if (!productId) return
    const payload = {
      productId,
      zones: defaultZones.map(z => ({
        zoneKey: z,
        materialId: zones[z]?.materialId || materials[0]?._id,
        colorId: zones[z]?.colorId || colors[0]?._id
      })),
      size: { system: 'US' as const, value: size },
      finish: { glossLevel: 0.2 },
      quantity
    }
    try {
      const res = await axios.post('/api/configurations', { ...payload, name: designName || 'My Design' }, { withCredentials: true })
      setPrice(res.data.finalPrice)
    } catch (err: any) {
      if (err.response?.status === 401) {
        alert('Please login to save designs')
        navigate('/login')
      } else {
        alert('Error calculating price')
      }
    }
  }

  async function saveDesign() {
    if (!user) {
      alert('Please login to save designs')
      navigate('/login')
      return
    }
    if (!productId) return
    const payload = {
      productId,
      zones: defaultZones.map(z => ({
        zoneKey: z,
        materialId: zones[z]?.materialId || materials[0]?._id,
        colorId: zones[z]?.colorId || colors[0]?._id
      })),
      size: { system: 'US' as const, value: size },
      finish: { glossLevel: 0.2 },
      quantity,
      name: designName || 'My Design'
    }
    try {
      const res = await axios.post('/api/configurations', payload, { withCredentials: true })
      alert(`Design saved! Price: $${res.data.finalPrice}`)
      navigate('/profile')
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to save design')
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Customize Your Shoe</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Shoe Zones</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {defaultZones.map(z => (
                <button
                  key={z}
                  onClick={() => setSelectedZone(z)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedZone === z
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
            <div className="mb-6">
              <h4 className="text-lg font-medium mb-3">Materials</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {materials.slice(0, 12).map(m => (
                  <button
                    key={m._id}
                    onClick={() => updateZone({ materialId: m._id })}
                    className={`p-3 border-2 rounded-lg text-sm transition ${
                      zones[selectedZone]?.materialId === m._id
                        ? 'border-indigo-600 bg-indigo-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-medium mb-3">Colors</h4>
              <div className="grid grid-cols-6 md:grid-cols-9 gap-3">
                {colors.slice(0, 18).map(c => (
                  <button
                    key={c._id}
                    onClick={() => updateZone({ colorId: c._id })}
                    className={`w-12 h-12 rounded-lg border-2 transition ${
                      zones[selectedZone]?.colorId === c._id
                        ? 'border-indigo-600 ring-2 ring-indigo-300'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="bg-white rounded-lg shadow p-6 sticky top-4">
            <h3 className="text-xl font-semibold mb-4">Options</h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Size (US)</label>
                <input
                  type="number"
                  value={size}
                  onChange={e => setSize(Number(e.target.value))}
                  min={6}
                  max={14}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={e => setQuantity(Number(e.target.value))}
                  min={1}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Design Name</label>
                <input
                  type="text"
                  value={designName}
                  onChange={e => setDesignName(e.target.value)}
                  placeholder="My Custom Shoe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
            {price !== null && (
              <div className="mb-4 p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-gray-600">Estimated Price</p>
                <p className="text-2xl font-bold text-indigo-600">${price.toFixed(2)}</p>
              </div>
            )}
            <div className="space-y-2">
              <button
                onClick={calculatePrice}
                className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-semibold"
              >
                Calculate Price
              </button>
              <button
                onClick={saveDesign}
                className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 font-semibold"
              >
                Save Design
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
