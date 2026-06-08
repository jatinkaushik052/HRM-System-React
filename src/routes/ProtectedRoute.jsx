import { Navigate } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

function ProtectedRoute({ children }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default ProtectedRoute
