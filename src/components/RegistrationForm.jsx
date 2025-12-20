import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotifications } from '../context/NotificationContext'
import Header from './Header'

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    gender: '',
    idNumber: '',
    address: '',
    email: '',
    phone: ''
  })
  const [verificationCode, setVerificationCode] = useState('')
  const [enteredCode, setEnteredCode] = useState('')
  const [showVerification, setShowVerification] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const navigate = useNavigate()
  const { addNotification } = useNotifications()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!isVerified) {
      // Simulate sending verification email
      const code = Math.floor(100000 + Math.random() * 900000).toString()
      setVerificationCode(code)
      setShowVerification(true)
      
      addNotification({
        type: 'info',
        title: 'Verification Email Sent',
        message: `A verification code has been sent to ${formData.email}. Please check your inbox.`,
        persistent: true
      })
      
      // In production, this would be sent via email API
      console.log('Verification code (for testing):', code)
      alert(`Verification code sent to ${formData.email}. For testing, your code is: ${code}`)
      return
    }

    // Registration complete
    console.log('Registration data:', formData)
    addNotification({
      type: 'success',
      title: 'Registration Successful',
      message: 'Your account has been created successfully! You can now log in.',
      persistent: false
    })
    
    setTimeout(() => {
      navigate('/login')
    }, 2000)
  }

  const handleVerifyCode = (e) => {
    e.preventDefault()
    if (enteredCode === verificationCode) {
      setIsVerified(true)
      setShowVerification(false)
      addNotification({
        type: 'success',
        title: 'Email Verified',
        message: 'Your email has been verified successfully!',
        persistent: false
      })
    } else {
      addNotification({
        type: 'error',
        title: 'Invalid Code',
        message: 'The verification code you entered is incorrect. Please try again.',
        persistent: false
      })
    }
  }

  const handleResendCode = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    setVerificationCode(code)
    addNotification({
      type: 'info',
      title: 'Code Resent',
      message: `A new verification code has been sent to ${formData.email}`,
      persistent: false
    })
    alert(`New verification code (for testing): ${code}`)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800">
            Citizen Registration Form
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div>
              <label 
                htmlFor="name" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label 
                htmlFor="dateOfBirth" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Date of Birth *
              </label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label 
                htmlFor="gender" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Gender *
              </label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label 
                htmlFor="idNumber" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                ID Number *
              </label>
              <input
                type="text"
                id="idNumber"
                name="idNumber"
                value={formData.idNumber}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your ID number"
              />
            </div>

            <div>
              <label 
                htmlFor="address" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Address *
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your address"
              />
            </div>

            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label 
                htmlFor="phone" 
                className="block text-sm font-bold text-gray-700 mb-2"
              >
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your phone number"
              />
            </div>

            {!isVerified ? (
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg text-lg"
              >
                Send Verification Email
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 shadow-md hover:shadow-lg text-lg"
              >
                Complete Registration
              </button>
            )}
          </form>

          {/* Email Verification Modal */}
          {showVerification && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Verify Your Email</h3>
                <p className="text-gray-600 mb-4">
                  We've sent a verification code to <strong>{formData.email}</strong>. 
                  Please enter the code below to verify your email address.
                </p>
                <form onSubmit={handleVerifyCode} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Verification Code
                    </label>
                    <input
                      type="text"
                      value={enteredCode}
                      onChange={(e) => setEnteredCode(e.target.value)}
                      required
                      maxLength="6"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl tracking-widest"
                      placeholder="000000"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
                    >
                      Verify
                    </button>
                    <button
                      type="button"
                      onClick={handleResendCode}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors duration-200"
                    >
                      Resend Code
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RegistrationForm

