import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { NotificationProvider } from './context/NotificationContext'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import RegistrationForm from './components/RegistrationForm'
import ForgotPassword from './components/ForgotPassword'
import AdminDashboard from './components/AdminDashboard'
import UserDashboard from './components/UserDashboard'
import UserProfileSettings from './components/UserProfileSettings'
import AdminProfileSettings from './components/AdminProfileSettings'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route 
              path="/admin-dashboard" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/user-dashboard" 
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/user-profile-settings" 
              element={
                <ProtectedRoute>
                  <UserProfileSettings />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin-profile-settings" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminProfileSettings />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App

