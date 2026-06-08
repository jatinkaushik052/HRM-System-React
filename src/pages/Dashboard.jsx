import StatCard from '../components/common/StatCard'
import { useApp } from '../hooks/useApp'

function Dashboard() {
  const { employees, user, roleConfig } = useApp()
  const total = employees.length
  const active = employees.filter((e) => e.status === 'Active').length
  const onLeave = employees.filter((e) => e.status === 'On Leave').length
  const departments = new Set(employees.map((e) => e.department)).size

  const recent = [...employees]
    .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
    .slice(0, 5)

  const name = user?.name || 'User'
  const roleTitle = roleConfig?.title || 'User'

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">Welcome back, {name} 👋</h2>
          <p className="text-sm text-indigo-100">
            You are logged in as {roleTitle}
          </p>
        </div>
        <span className="mt-2 inline-block w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-medium sm:mt-0">
          {roleConfig?.label || 'Member'} Access
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Employees" value={total} icon="👥" />
        <StatCard
          label="Active"
          value={active}
          icon="✅"
          accent="bg-green-100 text-green-600"
        />
        <StatCard
          label="On Leave"
          value={onLeave}
          icon="🌴"
          accent="bg-amber-100 text-amber-600"
        />
        <StatCard
          label="Departments"
          value={departments}
          icon="🏬"
          accent="bg-blue-100 text-blue-600"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">
          Recent Joinees
        </h2>
        <ul className="divide-y divide-slate-100">
          {recent.map((emp) => (
            <li key={emp.id} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
                  {emp.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-700">{emp.name}</p>
                  <p className="text-xs text-slate-400">{emp.role}</p>
                </div>
              </div>
              <span className="text-sm text-slate-500">{emp.joinDate}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Dashboard
