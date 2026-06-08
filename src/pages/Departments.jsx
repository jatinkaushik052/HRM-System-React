import { useState } from 'react'
import { useApp } from '../hooks/useApp'

const emptyForm = { name: '', head: '', description: '' }

function Departments() {
  const {
    departments,
    employees,
    addDepartment,
    deleteDepartment,
  } = useApp()
  const [form, setForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const countFor = (deptName) =>
    employees.filter((e) => e.department === deptName).length

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Department name is required')
      return
    }
    addDepartment({ ...form, name: form.name.trim() })
    setForm(emptyForm)
    setError('')
    setShowForm(false)
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {departments.length} departments · {employees.length} employees
        </p>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <span className="text-base">＋</span>
          {showForm ? 'Close' : 'Add Department'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-3"
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Operations"
            />
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Head
            </label>
            <input
              name="head"
              value={form.head}
              onChange={handleChange}
              className={inputClass}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">
              Description
            </label>
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              className={inputClass}
              placeholder="Short description"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Save Department
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 text-xl text-indigo-600">
                🏬
              </div>
              <button
                onClick={() => deleteDepartment(dept.id)}
                className="rounded-md px-2 py-1 text-xs font-medium text-red-500 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-800">
              {dept.name}
            </h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">
              {dept.description || 'No description'}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
              <span className="text-slate-500">
                Head:{' '}
                <span className="font-medium text-slate-700">
                  {dept.head || '—'}
                </span>
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                {countFor(dept.name)} members
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Departments
