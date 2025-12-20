import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import NotificationCenter from './NotificationCenter'

const Header = () => {
  const { isAuthenticated, isAdmin, logout, user } = useAuth()

  return (
    <header className="bg-blue-600 text-white p-4 md:p-6">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold">Citizen Registration System</h1>
        </div>
        <nav className="flex flex-wrap gap-4 md:gap-6 items-center">
          <Link 
            to="/" 
            className="hover:text-blue-200 transition-colors duration-200"
          >
            Home
          </Link>
          {!isAuthenticated ? (
            <>
              <Link 
                to="/login" 
                className="hover:text-blue-200 transition-colors duration-200"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="hover:text-blue-200 transition-colors duration-200"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {user?.userType === 'citizen' && (
                <Link 
                  to="/user-dashboard" 
                  className="hover:text-blue-200 transition-colors duration-200"
                >
                  My Dashboard
                </Link>
              )}
              {isAdmin() && (
                <Link 
                  to="/admin-dashboard" 
                  className="hover:text-blue-200 transition-colors duration-200"
                >
                  Admin Dashboard
                </Link>
              )}
              <span className="text-sm text-blue-200">
                Welcome, {user?.username}
              </span>
              <NotificationCenter />
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header

