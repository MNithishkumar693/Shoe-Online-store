import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Cart() {
  const [cart, setCart] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/cart', { withCredentials: true })
      .then(r => setCart(r.data))
      .catch(() => setCart(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-12">Loading...</div>
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <Link to="/catalog" className="text-indigo-600 hover:underline">Browse Products</Link>
      </div>
    )
  }

  const subtotal = cart.items.reduce((s: number, it: any) => s + (it.configurationId?.finalPrice || 0) * it.quantity, 0)

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="divide-y">
          {cart.items.map((it: any) => (
            <div key={it._id} className="p-6 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{it.configurationId?.name || 'Custom Design'}</h3>
                <p className="text-gray-600">Quantity: {it.quantity}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-800">${(it.configurationId?.finalPrice || 0) * it.quantity}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 bg-gray-50 border-t">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-800">Total</span>
            <span className="text-2xl font-bold text-indigo-600">${subtotal.toFixed(2)}</span>
          </div>
          <Link
            to="/checkout"
            className="block w-full text-center bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 font-semibold"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}
