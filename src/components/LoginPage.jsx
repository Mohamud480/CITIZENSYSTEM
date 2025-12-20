import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Header from './Header'

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    userType: 'citizen' // 'citizen' or 'admin'
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  // Default credentials for testing
  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('') // Clear error when user types
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    // Validate admin credentials
    if (formData.userType === 'admin') {
      if (formData.username !== ADMIN_CREDENTIALS.username || 
          formData.password !== ADMIN_CREDENTIALS.password) {
        setError('Invalid admin username or password')
        return
      }
    }
    
    // For citizens, accept any credentials (in production, this would be validated against database)
    // TODO: Add API call for actual authentication
    
    const userData = {
      username: formData.username,
      userType: formData.userType
    }
    
    // Store user data in auth context
    login(userData)
    
    // Navigate to appropriate dashboard based on user type
    if (formData.userType === 'admin') {
      navigate('/admin-dashboard')
    } else {
      navigate('/user-dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4">
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 w-full max-w-md">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800">
            Login
          </h2>
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label 
                htmlFor="username" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your username"
              />
            </div>
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>
            <div>
              <label 
                htmlFor="userType" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Login As
              </label>
              <select
                id="userType"
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="citizen">Citizen</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage

