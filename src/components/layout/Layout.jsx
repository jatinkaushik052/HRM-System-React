import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import { useApp } from '../../hooks/useApp'

const pageTitles = {
  dashboard: 'Dashboard',
  employees: 'Employees',
  departments: 'Departments',
  leaves: 'Leave Management',
  attendance: 'Attendance',
  profile: 'My Profile',
  settings: 'Settings',
}

function Layout() {
  const { user, roleConfig, logout } = useApp()
  const location = useLocation()
  const pageKey = location.pathname.replace('/', '') || 'dashboard'

  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar pages={roleConfig?.pages ?? []} onLogout={logout} />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          title={pageTitles[pageKey] || 'Dashboard'}
          user={user}
          roleConfig={roleConfig}
        />

        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
