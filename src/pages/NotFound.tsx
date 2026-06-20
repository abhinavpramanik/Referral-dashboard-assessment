import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center px-4">
      {/* 404 Number */}
      <h1 className="text-9xl font-bold text-gray-200 select-none">404</h1>

      {/* Message */}
      <p className="text-2xl font-semibold text-gray-700 mt-2">Page Not Found</p>
      <p className="text-gray-400 mt-2 text-center max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>

      {/* CTA */}
      <Link
        to="/"
        className="mt-8 px-8 py-3 bg-blue-600 text-white rounded-lg
                   hover:bg-blue-700 transition-all font-medium shadow-sm hover:shadow-md"
      >
        Back to dashboard
      </Link>
    </div>
  )
}

export default NotFound
