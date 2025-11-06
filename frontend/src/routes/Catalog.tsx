import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

type Product = { _id: string; name: string; description?: string; basePrice: number; thumbnailUrl?: string }

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/products').then(r => {
      setProducts(r.data)
      setLoading(false)
    }).catch(() => {
      setProducts([])
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="text-center py-12">Loading...</div>

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Product Catalog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => (
          <Link
            key={p._id}
            to={`/products/${p._id}`}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
          >
            {p.thumbnailUrl && (
              <img src={p.thumbnailUrl} alt={p.name} className="w-full h-48 object-cover" />
            )}
            <div className="p-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{p.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{p.description || 'Customize your own style'}</p>
              <p className="text-indigo-600 font-bold">From ${p.basePrice}</p>
            </div>
          </Link>
        ))}
      </div>
      {products.length === 0 && (
        <div className="text-center py-12 text-gray-500">No products available</div>
      )}
    </div>
  )
}
