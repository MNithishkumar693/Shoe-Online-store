import axios from 'axios'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

export default function Orders() {
  const user = useSelector((state: any) => state.auth.user)
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      axios.get('/api/orders', { withCredentials: true })
        .then(r => setOrders(r.data))
        .catch(() => setOrders([]))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [user])

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Please Login</h2>
        <a href="/login" className="text-indigo-600 hover:underline">Login to view your orders</a>
      </div>
    )
  }

  if (loading) return <div className="text-center py-12">Loading...</div>

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Order History</h2>
      {orders.length === 0 ? (
        <div className="text-center py-12 text-gray-500">No orders yet</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map(o => (
                <tr key={o._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{o._id.slice(-8)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{o.items?.length || 0} item(s)</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${o.totals?.total?.toFixed(2) || 0}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      o.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      o.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      o.status === 'in_production' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {o.placedAt ? new Date(o.placedAt).toLocaleDateString() : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
