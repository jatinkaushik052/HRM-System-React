import { Navigate } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

function RoleGuard({ pageKey, children }) {
  const { roleConfig } = useApp()
  if (!roleConfig) return <Navigate to="/login" replace />
  if (!roleConfig.pages.includes(pageKey)) {
    return <Navigate to={`/${roleConfig.pages[0]}`} replace />
  }
  return children
}

export default RoleGuard
