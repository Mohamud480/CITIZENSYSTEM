import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../context/NotificationContext'
import { userAPI } from '../utils/api'
import Header from './Header'

const UserDashboard = () => {
  const { user } = useAuth()
  const [userData, setUserData] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addNotification } = useNotifications()

  useEffect(() => {
    if (user?.id) {
      fetchUserProfile()
    }
  }, [user])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      const response = await userAPI.getProfile(user.id)
      setUserData(response.data)
      setEditData(response.data)
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: error.message || 'Failed to load profile',
        persistent: false
      })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    try {
      const response = await userAPI.updateProfile(user.id, {
        name: editData.name,
        gender: editData.gender,
        address: editData.address,
        email: editData.email,
        phone: editData.phone
      })
      
      setUserData(response.data)
      setIsEditing(false)
      addNotification({
        type: 'success',
        title: 'Profile Updated',
        message: 'Your information has been updated successfully!',
        persistent: false
      })
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Update Failed',
        message: error.message || 'Failed to update profile',
        persistent: false
      })
    }
  }

  const handleCancel = () => {
    setEditData(userData)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              My Dashboard
            </h2>
            <Link
              to="/user-profile-settings"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Profile Settings
            </Link>
          </div>

          {loading ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600">Loading profile...</p>
            </div>
          ) : userData ? (
            <>
              {/* Registration Status Card */}
              <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Registration Status</h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      userData.registrationStatus === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : userData.registrationStatus === 'Pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {userData.registrationStatus}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Registered on</p>
                    <p className="text-sm font-semibold text-gray-800">{userData.registrationDate}</p>
                  </div>
                </div>
              </div>

              {/* Personal Information Card */}
              <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                    >
                      Edit Information
                    </button>
                  )}
                </div>

                {!isEditing ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-1">Full Name</label>
                        <p className="text-gray-800">{userData.name}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-1">ID Number</label>
                        <p className="text-gray-800">{userData.idNumber}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-1">Date of Birth</label>
                        <p className="text-gray-800">{userData.dateOfBirth}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-1">Gender</label>
                        <p className="text-gray-800">{userData.gender}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-1">Email</label>
                        <p className="text-gray-800">{userData.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-600 mb-1">Phone Number</label>
                        <p className="text-gray-800">{userData.phone}</p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-600 mb-1">Address</label>
                      <p className="text-gray-800">{userData.address}</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSave} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={editData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">ID Number</label>
                        <input
                          type="text"
                          name="idNumber"
                          value={editData.idNumber}
                          disabled
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                        />
                        <p className="text-xs text-gray-500 mt-1">ID Number cannot be changed</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Date of Birth</label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={editData.dateOfBirth}
                          disabled
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                        />
                        <p className="text-xs text-gray-500 mt-1">Date of Birth cannot be changed</p>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                        <select
                          name="gender"
                          value={editData.gender}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={editData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={editData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Address *</label>
                      <textarea
                        name="address"
                        value={editData.address}
                        onChange={handleChange}
                        required
                        rows="3"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="submit"
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                      >
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-600">No profile data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserDashboard

