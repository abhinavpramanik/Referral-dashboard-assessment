import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Cookies from 'js-cookie'

const Navbar = () => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <Link to="/" className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
            Go Business
          </Link>

          {/* Desktop Nav */}
          <div className="hidden sm:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              Home
            </Link>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-red-500 font-medium transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="sm:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="sm:hidden border-t border-gray-200 py-2 animate-in fade-in">
            <Link
              to="/"
              className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <button
              onClick={() => {
                setMenuOpen(false)
                handleLogout()
              }}
              className="block w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-md font-medium cursor-pointer"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
