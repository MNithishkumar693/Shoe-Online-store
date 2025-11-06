import { useEffect, useState } from 'react'
import axios from 'axios'
import { useSelector } from 'react-redux'

export default function Profile() {
  const user = useSelector((state: any) => state.auth.user)
  const [configs, setConfigs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      axios.get('/api/configurations', { withCredentials: true })
        .then(r => setConfigs(r.data))
        .catch(() => setConfigs([]))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [user])

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Please Login</h2>
        <a href="/login" className="text-indigo-600 hover:underline">Login to view your profile</a>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Profile</h2>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Account Information</h3>
        <p className="text-gray-700"><strong>Name:</strong> {user.name}</p>
        <p className="text-gray-700"><strong>Email:</strong> {user.email}</p>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Saved Designs</h3>
        {loading ? (
          <div>Loading...</div>
        ) : configs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No saved designs</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {configs.map(c => (
              <div key={c._id} className="bg-white rounded-lg shadow p-4">
                <h4 className="font-semibold text-gray-800 mb-2">{c.name || 'Untitled Design'}</h4>
                <p className="text-sm text-gray-600 mb-2">Price: ${c.finalPrice?.toFixed(2)}</p>
                <p className="text-xs text-gray-500">Size: {c.size?.value} ({c.size?.system})</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
