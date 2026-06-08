import { useState } from 'react'
import { departments } from '../../data/employees'

const emptyForm = {
  name: '',
  email: '',
  department: departments[0],
  role: '',
  salary: '',
  status: 'Active',
  joinDate: '',
}

function EmployeeModal({ onClose, onSave, employee }) {
  const isEditing = Boolean(employee)
  const [form, setForm] = useState(() =>
    employee
      ? {
          name: employee.name,
          email: employee.email,
          department: employee.department,
          role: employee.role,
          salary: String(employee.salary),
          status: employee.status,
          joinDate: employee.joinDate,
        }
      : emptyForm,
  )
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Invalid email'
    if (!form.role.trim()) next.role = 'Role is required'
    if (!form.salary || Number(form.salary) <= 0) next.salary = 'Enter valid salary'
    if (!form.joinDate) next.joinDate = 'Join date is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const payload = { ...form, salary: Number(form.salary) }
    onSave(isEditing ? { ...employee, ...payload } : payload)
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-800">
            {isEditing ? 'Edit Employee' : 'Add Employee'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Email
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass}
                placeholder="john@company.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Department
              </label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className={inputClass}
              >
                {departments.map((dep) => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Role
              </label>
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                className={inputClass}
                placeholder="Software Engineer"
              />
              {errors.role && (
                <p className="mt-1 text-xs text-red-500">{errors.role}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Salary (₹)
              </label>
              <input
                name="salary"
                type="number"
                value={form.salary}
                onChange={handleChange}
                className={inputClass}
                placeholder="50000"
              />
              {errors.salary && (
                <p className="mt-1 text-xs text-red-500">{errors.salary}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Join Date
              </label>
              <input
                name="joinDate"
                type="date"
                value={form.joinDate}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.joinDate && (
                <p className="mt-1 text-xs text-red-500">{errors.joinDate}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              {isEditing ? 'Update Employee' : 'Save Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EmployeeModal
