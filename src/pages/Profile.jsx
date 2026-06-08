import { useApp } from '../hooks/useApp'

const statusStyles = {
  Active: 'bg-green-100 text-green-700',
  'On Leave': 'bg-amber-100 text-amber-700',
  Inactive: 'bg-slate-200 text-slate-600',
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between border-b border-slate-100 py-3 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-700">{value}</span>
    </div>
  )
}

function Profile() {
  const { currentEmployee: employee, user } = useApp()
  if (!employee) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">
        No profile information available.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100 text-3xl font-bold text-indigo-600">
          {employee.name.charAt(0)}
        </div>
        <h2 className="mt-4 text-xl font-semibold text-slate-800">
          {employee.name}
        </h2>
        <p className="text-sm text-slate-500">{employee.role}</p>
        <span
          className={`mt-3 rounded-full px-3 py-1 text-xs font-medium ${
            statusStyles[employee.status] || statusStyles.Inactive
          }`}
        >
          {employee.status}
        </span>
        <p className="mt-4 text-xs text-slate-400">{user?.email}</p>
      </div>

      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-2 text-lg font-semibold text-slate-800">
            Personal Information
          </h3>
          <InfoRow label="Full Name" value={employee.name} />
          <InfoRow label="Email" value={employee.email} />
          <InfoRow label="Role" value={employee.role} />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-2 text-lg font-semibold text-slate-800">
            Job Details
          </h3>
          <InfoRow label="Department" value={employee.department} />
          <InfoRow label="Join Date" value={employee.joinDate} />
          <InfoRow
            label="Salary"
            value={`₹${employee.salary.toLocaleString('en-IN')}`}
          />
          <InfoRow label="Status" value={employee.status} />
        </div>
      </div>
    </div>
  )
}

export default Profile
