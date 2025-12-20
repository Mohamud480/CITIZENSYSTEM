import { Link } from 'react-router-dom'
import Header from './Header'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Welcome to Citizen Registration System
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Register as a citizen or login as an administrator to manage citizen records.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Register as Citizen
            </Link>
            <Link
              to="/login"
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage

