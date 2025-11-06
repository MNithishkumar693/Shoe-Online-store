import { Link, Outlet } from 'react-router-dom'

export default function Admin() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage products, materials, colors, and orders</p>
      </div>
      <div className="bg-white rounded-lg shadow mb-6">
        <nav className="flex border-b">
          <Link to="/admin/products" className="px-6 py-3 border-b-2 border-transparent hover:border-indigo-500 hover:text-indigo-600 font-medium">Products</Link>
          <Link to="/admin/materials" className="px-6 py-3 border-b-2 border-transparent hover:border-indigo-500 hover:text-indigo-600 font-medium">Materials</Link>
          <Link to="/admin/colors" className="px-6 py-3 border-b-2 border-transparent hover:border-indigo-500 hover:text-indigo-600 font-medium">Colors</Link>
          <Link to="/admin/orders" className="px-6 py-3 border-b-2 border-transparent hover:border-indigo-500 hover:text-indigo-600 font-medium">Orders</Link>
        </nav>
      </div>
      <Outlet />
    </div>
  )
}

