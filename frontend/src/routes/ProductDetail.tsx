import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    axios.get(`/api/products/${id}`)
      .then(r => setProduct(r.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-center py-12">Loading...</div>
  if (!product) return <div className="text-center py-12 text-gray-500">Product not found</div>

  return (
    <div>
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h2>
        <p className="text-gray-600 mb-6 text-lg">{product.description || 'Customize your own style'}</p>
        <div className="mb-6">
          <p className="text-2xl font-bold text-indigo-600">Starting at ${product.basePrice}</p>
        </div>
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Available Zones</h3>
          <div className="flex flex-wrap gap-2">
            {product.availableZones?.map((z: string) => (
              <span key={z} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                {z}
              </span>
            ))}
          </div>
        </div>
        <Link
          to={`/customize/${product._id}`}
          className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition"
        >
          Customize Now
        </Link>
      </div>
    </div>
  )
}
