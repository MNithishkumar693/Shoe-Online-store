import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setUser, clearUser } from '../store/store'

export default function App() {
  const [loading, setLoading] = useState(true)
  const user = useSelector((state: any) => state.auth.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('/api/auth/me', { withCredentials: true })
      .then(r => dispatch(setUser(r.data)))
      .catch(() => dispatch(clearUser()))
      .finally(() => setLoading(false))
  }, [dispatch])

  const handleLogout = async () => {
    await axios.post('/api/auth/logout', {}, { withCredentials: true })
    dispatch(clearUser())
    navigate('/')
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  const isAdmin = user?.roles?.includes('admin')

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="text-2xl font-bold text-indigo-600">ShoeCustom</Link>
            <nav className="flex gap-6 items-center">
              <Link to="/catalog" className="text-gray-700 hover:text-indigo-600">Catalog</Link>
              <Link to="/cart" className="text-gray-700 hover:text-indigo-600">Cart</Link>
              {user ? (
                <>
                  <Link to="/orders" className="text-gray-700 hover:text-indigo-600">Orders</Link>
                  <Link to="/profile" className="text-gray-700 hover:text-indigo-600">Profile</Link>
                  {isAdmin && <Link to="/admin" className="text-purple-600 hover:text-purple-700 font-semibold">Admin</Link>}
                  <button onClick={handleLogout} className="text-gray-700 hover:text-red-600">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-indigo-600">Login</Link>
                  <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">Sign Up</Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
