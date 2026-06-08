import { useState } from 'react'
import EmployeeModal from '../components/common/EmployeeModal'
import { useApp } from '../hooks/useApp'

const statusStyles = {
  Active: 'bg-green-100 text-green-700',
  'On Leave': 'bg-amber-100 text-amber-700',
  Inactive: 'bg-slate-200 text-slate-600',
}

function Employees() {
  const {
    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    permissions,
  } = useApp()
  const { canAdd, canEdit, canDelete } = permissions ?? {
    canAdd: true,
    canEdit: true,
    canDelete: true,
  }
  const showActions = canEdit || canDelete
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  const filtered = employees.filter((emp) => {
    const q = search.toLowerCase()
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.email.toLowerCase().includes(q) ||
      emp.department.toLowerCase().includes(q) ||
      emp.role.toLowerCase().includes(q)
    )
  })

  const openAddModal = () => {
    setEditingEmployee(null)
    setIsModalOpen(true)
  }

  const openEditModal = (employee) => {
    setEditingEmployee(employee)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingEmployee(null)
  }

  const handleSave = (employee) => {
    if (editingEmployee) {
      updateEmployee(employee)
    } else {
      addEmployee(employee)
    }
    closeModal()
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, department..."
          className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:max-w-sm"
        />
        {canAdd && (
          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <span className="text-base">＋</span> Add Employee
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-3 font-medium">Employee</th>
              <th className="px-6 py-3 font-medium">Department</th>
              <th className="px-6 py-3 font-medium">Role</th>
              <th className="px-6 py-3 font-medium">Salary</th>
              <th className="px-6 py-3 font-medium">Status</th>
              {showActions && (
                <th className="px-6 py-3 text-right font-medium">Action</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={showActions ? 6 : 5}
                  className="px-6 py-10 text-center text-slate-400"
                >
                  No employees found.
                </td>
              </tr>
            ) : (
              filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
                        {emp.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-700">{emp.name}</p>
                        <p className="text-xs text-slate-400">{emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{emp.department}</td>
                  <td className="px-6 py-4 text-slate-600">{emp.role}</td>
                  <td className="px-6 py-4 text-slate-600">
                    ₹{emp.salary.toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[emp.status] || statusStyles.Inactive
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  {showActions && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        {canEdit && (
                          <button
                            onClick={() => openEditModal(emp)}
                            className="rounded-md px-2 py-1 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
                          >
                            Edit
                          </button>
                        )}
                        {canDelete && (
                          <button
                            onClick={() => deleteEmployee(emp.id)}
                            className="rounded-md px-2 py-1 text-sm font-medium text-red-500 hover:bg-red-50"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <EmployeeModal
          employee={editingEmployee}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

export default Employees
