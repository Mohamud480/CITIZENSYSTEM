import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  FaUsers, 
  FaFileAlt, 
  FaBars, 
  FaTimes,
  FaUserCog
} from 'react-icons/fa'
import { useNotifications } from '../context/NotificationContext'
import { citizensAPI, reportsAPI } from '../utils/api'
import Header from './Header'

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('citizens')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [editingCitizen, setEditingCitizen] = useState(null)
  const [showReport, setShowReport] = useState(null)
  const [citizensList, setCitizensList] = useState([])
  const [loading, setLoading] = useState(true)
  const [reportType, setReportType] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const { addNotification } = useNotifications()

  // Fetch citizens on component mount
  useEffect(() => {
    fetchCitizens()
  }, [])

  const fetchCitizens = async () => {
    try {
      setLoading(true)
      const response = await citizensAPI.getAll()
      setCitizensList(response.data)
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: error.message || 'Failed to load citizens',
        persistent: false
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (id) => {
    const citizen = citizensList.find(c => c.id === id)
    if (citizen) {
      setEditingCitizen({ ...citizen })
    }
  }

  const handleSaveEdit = async (e) => {
    e.preventDefault()
    if (editingCitizen) {
      try {
        const response = await citizensAPI.update(editingCitizen.id, {
          name: editingCitizen.name,
          gender: editingCitizen.gender,
          status: editingCitizen.status,
          registrationDate: editingCitizen.registrationDate
        })
        
        setCitizensList(citizensList.map(c => 
          c.id === editingCitizen.id ? response.data : c
        ))
        setEditingCitizen(null)
        addNotification({
          type: 'success',
          title: 'Citizen Updated',
          message: `Information for ${editingCitizen.name} has been updated successfully.`,
          persistent: false
        })
      } catch (error) {
        addNotification({
          type: 'error',
          title: 'Update Failed',
          message: error.message || 'Failed to update citizen information',
          persistent: false
        })
      }
    }
  }

  const handleCancelEdit = () => {
    setEditingCitizen(null)
  }

  const handleEditChange = (e) => {
    setEditingCitizen({
      ...editingCitizen,
      [e.target.name]: e.target.value
    })
  }

  const handleDelete = async (id) => {
    const citizen = citizensList.find(c => c.id === id)
    if (window.confirm('Are you sure you want to delete this citizen record? This action cannot be undone.')) {
      try {
        await citizensAPI.delete(id)
        setCitizensList(citizensList.filter(c => c.id !== id))
        addNotification({
          type: 'success',
          title: 'Citizen Deleted',
          message: `Record for ${citizen?.name || 'citizen'} has been deleted successfully.`,
          persistent: false
        })
      } catch (error) {
        addNotification({
          type: 'error',
          title: 'Delete Failed',
          message: error.message || 'Failed to delete citizen record',
          persistent: false
        })
      }
    }
  }

  const handleViewReport = (id) => {
    const citizen = citizensList.find(c => c.id === id)
    if (citizen) {
      setShowReport(citizen)
    }
  }

  const handleGenerateReport = async () => {
    try {
      const response = await reportsAPI.generate(reportType, startDate || null, endDate || null)
      addNotification({
        type: 'success',
        title: 'Report Generated',
        message: `Report generated successfully. Found ${response.data.totalRecords} records.`,
        persistent: false
      })
      // You can add logic here to display or download the report
      console.log('Report data:', response.data)
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Report Generation Failed',
        message: error.message || 'Failed to generate report',
        persistent: false
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex flex-col md:flex-row">
        {/* Sidebar Navigation */}
        <aside className={`bg-blue-600 text-white transition-all duration-300 ${
          isCollapsed ? 'md:w-20' : 'md:w-64'
        } w-full min-h-screen p-4 relative`}>
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden mb-4 text-white hover:text-blue-200 transition-colors duration-200"
          >
            {isSidebarOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:block absolute top-4 right-4 text-white hover:text-blue-200 transition-colors duration-200"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <FaBars className="w-5 h-5" /> : <FaTimes className="w-5 h-5" />}
          </button>

          {/* Sidebar Title */}
          {!isCollapsed && (
            <div className="hidden md:block mb-6 mt-8">
              <h2 className="text-xl font-bold">Admin Panel</h2>
            </div>
          )}

          <nav className={`${isSidebarOpen ? 'block' : 'hidden'} md:block space-y-2 mt-4 md:mt-0`}>
            <button
              onClick={() => {
                setActiveSection('citizens')
                setIsSidebarOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                activeSection === 'citizens' 
                  ? 'bg-blue-700 text-white shadow-lg transform scale-105' 
                  : 'hover:bg-blue-700 hover:text-white hover:shadow-md hover:transform hover:scale-105'
              }`}
              title="View Citizens"
            >
              <FaUsers className={`flex-shrink-0 transition-transform duration-200 ${
                isCollapsed ? 'text-xl mx-auto' : 'text-lg'
              } ${activeSection === 'citizens' ? 'scale-110' : 'group-hover:scale-110'}`} />
              {!isCollapsed && (
                <span className="font-medium transition-all duration-200">View Citizens</span>
              )}
            </button>
            
            <button
              onClick={() => {
                setActiveSection('reports')
                setIsSidebarOpen(false)
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                activeSection === 'reports' 
                  ? 'bg-blue-700 text-white shadow-lg transform scale-105' 
                  : 'hover:bg-blue-700 hover:text-white hover:shadow-md hover:transform hover:scale-105'
              }`}
              title="Generate Reports"
            >
              <FaFileAlt className={`flex-shrink-0 transition-transform duration-200 ${
                isCollapsed ? 'text-xl mx-auto' : 'text-lg'
              } ${activeSection === 'reports' ? 'scale-110' : 'group-hover:scale-110'}`} />
              {!isCollapsed && (
                <span className="font-medium transition-all duration-200">Generate Reports</span>
              )}
            </button>
            <Link
              to="/admin-profile-settings"
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group hover:bg-blue-700 hover:text-white hover:shadow-md hover:transform hover:scale-105`}
              title="Profile Settings"
            >
              <FaUserCog className={`flex-shrink-0 transition-transform duration-200 ${
                isCollapsed ? 'text-xl mx-auto' : 'text-lg'
              } group-hover:scale-110`} />
              {!isCollapsed && (
                <span className="font-medium transition-all duration-200">Profile Settings</span>
              )}
            </Link>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8">
          {activeSection === 'citizens' && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                Citizens Database
              </h2>
              {loading ? (
                <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                  <p className="text-gray-600">Loading citizens...</p>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-blue-600 text-white">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-bold">Name</th>
                          <th className="px-4 py-3 text-left text-sm font-bold">ID Number</th>
                          <th className="px-4 py-3 text-left text-sm font-bold">Date of Birth</th>
                          <th className="px-4 py-3 text-left text-sm font-bold">Gender</th>
                          <th className="px-4 py-3 text-left text-sm font-bold">Status</th>
                          <th className="px-4 py-3 text-left text-sm font-bold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {citizensList.length === 0 ? (
                          <tr>
                            <td colSpan="6" className="px-4 py-8 text-center text-gray-500">
                              No citizens found
                            </td>
                          </tr>
                        ) : (
                          citizensList.map((citizen) => (
                        <tr key={citizen.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-gray-700">{citizen.name}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{citizen.idNumber}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{citizen.dateOfBirth}</td>
                          <td className="px-4 py-3 text-sm text-gray-700">{citizen.gender}</td>
                          <td className="px-4 py-3 text-sm">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              citizen.status === 'Active' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {citizen.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => handleEdit(citizen.id)}
                                className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors duration-200"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleViewReport(citizen.id)}
                                className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors duration-200"
                              >
                                View Report
                              </button>
                              <button
                                onClick={() => handleDelete(citizen.id)}
                                className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors duration-200"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                          </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeSection === 'reports' && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                Generate Reports
              </h2>
              <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Report Type
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>All Citizens</option>
                      <option>Active Citizens</option>
                      <option>Pending Registrations</option>
                      <option>Registration by Date Range</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Date Range (Optional)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="date"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="date"
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <button className="w-full md:w-auto bg-blue-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg">
                    Generate Report
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Edit Citizen Modal */}
      {editingCitizen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-gray-800">Edit Citizen Information</h3>
                <button
                  onClick={handleCancelEdit}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={editingCitizen.name}
                      onChange={handleEditChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      ID Number
                    </label>
                    <input
                      type="text"
                      name="idNumber"
                      value={editingCitizen.idNumber}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                    />
                    <p className="text-xs text-gray-500 mt-1">ID Number cannot be changed</p>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={editingCitizen.dateOfBirth}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                    />
                    <p className="text-xs text-gray-500 mt-1">Date of Birth cannot be changed</p>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      value={editingCitizen.gender}
                      onChange={handleEditChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Status *
                    </label>
                    <select
                      name="status"
                      value={editingCitizen.status}
                      onChange={handleEditChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Registration Date
                    </label>
                    <input
                      type="date"
                      name="registrationDate"
                      value={editingCitizen.registrationDate}
                      onChange={handleEditChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Report Modal */}
      {showReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Citizen Report</h3>
                <button
                  onClick={() => setShowReport(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="text-lg font-bold text-gray-800 mb-4">Personal Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Full Name</label>
                      <p className="text-gray-800">{showReport.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">ID Number</label>
                      <p className="text-gray-800">{showReport.idNumber}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Date of Birth</label>
                      <p className="text-gray-800">{showReport.dateOfBirth}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Gender</label>
                      <p className="text-gray-800">{showReport.gender}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Registration Status</label>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold inline-block ${
                        showReport.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : showReport.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {showReport.status}
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-1">Registration Date</label>
                      <p className="text-gray-800">{showReport.registrationDate}</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setShowReport(null)
                      handleEdit(showReport.id)
                    }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
                  >
                    Edit Information
                  </button>
                  <button
                    onClick={() => {
                      // Generate PDF or print functionality
                      window.print()
                    }}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
                  >
                    Print Report
                  </button>
                  <button
                    onClick={() => setShowReport(null)}
                    className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors duration-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard

