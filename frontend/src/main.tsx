import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './store/store'
import './index.css'
import App from './routes/App'
import Home from './routes/Home'
import Catalog from './routes/Catalog'
import ProductDetail from './routes/ProductDetail'
import Customizer from './routes/Customizer'
import Cart from './routes/Cart'
import Checkout from './routes/Checkout'
import Profile from './routes/Profile'
import Orders from './routes/Orders'
import Login from './routes/Login'
import Signup from './routes/Signup'
import Admin from './routes/Admin'
import AdminProducts from './routes/admin/AdminProducts'
import AdminMaterials from './routes/admin/AdminMaterials'
import AdminColors from './routes/admin/AdminColors'
import AdminOrders from './routes/admin/AdminOrders'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalog', element: <Catalog /> },
      { path: 'products/:id', element: <ProductDetail /> },
      { path: 'customize/:id', element: <Customizer /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'profile', element: <Profile /> },
      { path: 'orders', element: <Orders /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      {
        path: 'admin',
        element: <Admin />,
        children: [
          { index: true, element: <AdminProducts /> },
          { path: 'products', element: <AdminProducts /> },
          { path: 'materials', element: <AdminMaterials /> },
          { path: 'colors', element: <AdminColors /> },
          { path: 'orders', element: <AdminOrders /> }
        ]
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
)


