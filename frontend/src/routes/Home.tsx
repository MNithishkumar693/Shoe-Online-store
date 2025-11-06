import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">Design Your Custom Shoes</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Create your own unique style with our interactive customizer. Choose materials, colors, and finishes to make shoes that are truly yours.
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          to="/catalog"
          className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition"
        >
          Start Customizing
        </Link>
        <Link
          to="/catalog"
          className="bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-50 transition"
        >
          Browse Catalog
        </Link>
      </div>
    </div>
  )
}
