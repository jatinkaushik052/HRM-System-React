import { NavLink } from 'react-router-dom'

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'employees', label: 'Employees', icon: '👥' },
  { key: 'departments', label: 'Departments', icon: '🏬' },
  { key: 'leaves', label: 'Leave Management', icon: '📝' },
  { key: 'attendance', label: 'Attendance', icon: '🕒' },
  { key: 'profile', label: 'My Profile', icon: '👤' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
]

function Sidebar({ onLogout, pages = [] }) {
  const visibleItems = navItems.filter((item) => pages.includes(item.key))

  return (
    <aside className="flex w-60 flex-col bg-slate-900 text-slate-200">
      <div className="flex h-16 items-center gap-2 border-b border-slate-700 px-6">
        <span className="text-2xl">🏢</span>
        <span className="text-lg font-bold text-white">HRM System</span>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {visibleItems.map((item) => (
          <NavLink
            key={item.key}
            to={`/${item.key}`}
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-700 p-4">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <span className="text-lg">🚪</span>
          Logout
        </button>
        <p className="mt-3 px-4 text-xs text-slate-500">
          © {new Date().getFullYear()} HRM System
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
