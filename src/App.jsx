import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ProtectedRoute from './routes/ProtectedRoute'
import RoleGuard from './routes/RoleGuard'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import Departments from './pages/Departments'
import Leaves from './pages/Leaves'
import Attendance from './pages/Attendance'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={
            <RoleGuard pageKey="dashboard">
              <Dashboard />
            </RoleGuard>
          }
        />
        <Route
          path="/employees"
          element={
            <RoleGuard pageKey="employees">
              <Employees />
            </RoleGuard>
          }
        />
        <Route
          path="/departments"
          element={
            <RoleGuard pageKey="departments">
              <Departments />
            </RoleGuard>
          }
        />
        <Route
          path="/leaves"
          element={
            <RoleGuard pageKey="leaves">
              <Leaves />
            </RoleGuard>
          }
        />
        <Route
          path="/attendance"
          element={
            <RoleGuard pageKey="attendance">
              <Attendance />
            </RoleGuard>
          }
        />
        <Route
          path="/profile"
          element={
            <RoleGuard pageKey="profile">
              <Profile />
            </RoleGuard>
          }
        />
        <Route
          path="/settings"
          element={
            <RoleGuard pageKey="settings">
              <Settings />
            </RoleGuard>
          }
        />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
