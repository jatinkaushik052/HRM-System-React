import { useState } from 'react'
import StatCard from '../components/common/StatCard'
import { leaveTypes } from '../data/leaves'
import { useApp } from '../hooks/useApp'

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
}

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        statusStyles[status] || statusStyles.Pending
      }`}
    >
      {status}
    </span>
  )
}

function Leaves() {
  const {
    leaves,
    user,
    permissions,
    applyLeave,
    updateLeaveStatus,
  } = useApp()
  const canApprove = permissions?.canApprove
  const selfService = permissions?.selfService

  const myLeaves = leaves.filter((l) => l.employeeName === user?.name)
  const visibleLeaves = canApprove ? leaves : myLeaves

  const pending = leaves.filter((l) => l.status === 'Pending').length
  const approved = leaves.filter((l) => l.status === 'Approved').length
  const rejected = leaves.filter((l) => l.status === 'Rejected').length

  const emptyForm = { type: leaveTypes[0], from: '', to: '', reason: '' }
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.from) next.from = 'Required'
    if (!form.to) next.to = 'Required'
    if (form.from && form.to && form.to < form.from)
      next.to = 'End date must be after start date'
    if (!form.reason.trim()) next.reason = 'Reason is required'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    applyLeave({
      employeeName: user.name,
      type: form.type,
      from: form.from,
      to: form.to,
      reason: form.reason.trim(),
      status: 'Pending',
      appliedOn: new Date().toISOString().slice(0, 10),
    })
    setForm(emptyForm)
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500'

  return (
    <div className="space-y-6">
      {canApprove && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCard
            label="Pending"
            value={pending}
            icon="⏳"
            accent="bg-amber-100 text-amber-600"
          />
          <StatCard
            label="Approved"
            value={approved}
            icon="✅"
            accent="bg-green-100 text-green-600"
          />
          <StatCard
            label="Rejected"
            value={rejected}
            icon="❌"
            accent="bg-red-100 text-red-600"
          />
        </div>
      )}

      {selfService && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Apply for Leave
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Leave Type
              </label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className={inputClass}
              >
                {leaveTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  From
                </label>
                <input
                  type="date"
                  name="from"
                  value={form.from}
                  onChange={handleChange}
                  className={inputClass}
                />
                {errors.from && (
                  <p className="mt-1 text-xs text-red-500">{errors.from}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  To
                </label>
                <input
                  type="date"
                  name="to"
                  value={form.to}
                  onChange={handleChange}
                  className={inputClass}
                />
                {errors.to && (
                  <p className="mt-1 text-xs text-red-500">{errors.to}</p>
                )}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-600">
                Reason
              </label>
              <textarea
                name="reason"
                value={form.reason}
                onChange={handleChange}
                rows={2}
                className={inputClass}
                placeholder="Brief reason for leave"
              />
              {errors.reason && (
                <p className="mt-1 text-xs text-red-500">{errors.reason}</p>
              )}
            </div>
          </div>
          <div className="mt-4">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Submit Request
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-800">
            {canApprove ? 'All Leave Requests' : 'My Leave Requests'}
          </h2>
        </div>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              {canApprove && <th className="px-6 py-3 font-medium">Employee</th>}
              <th className="px-6 py-3 font-medium">Type</th>
              <th className="px-6 py-3 font-medium">Duration</th>
              <th className="px-6 py-3 font-medium">Reason</th>
              <th className="px-6 py-3 font-medium">Status</th>
              {canApprove && (
                <th className="px-6 py-3 text-right font-medium">Action</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleLeaves.length === 0 ? (
              <tr>
                <td
                  colSpan={canApprove ? 6 : 4}
                  className="px-6 py-10 text-center text-slate-400"
                >
                  No leave requests.
                </td>
              </tr>
            ) : (
              visibleLeaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-slate-50">
                  {canApprove && (
                    <td className="px-6 py-4 font-medium text-slate-700">
                      {leave.employeeName}
                    </td>
                  )}
                  <td className="px-6 py-4 text-slate-600">{leave.type}</td>
                  <td className="px-6 py-4 text-slate-600">
                    {leave.from} → {leave.to}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{leave.reason}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={leave.status} />
                  </td>
                  {canApprove && (
                    <td className="px-6 py-4 text-right">
                      {leave.status === 'Pending' ? (
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => updateLeaveStatus(leave.id, 'Approved')}
                            className="rounded-md px-2 py-1 text-sm font-medium text-green-600 hover:bg-green-50"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateLeaveStatus(leave.id, 'Rejected')}
                            className="rounded-md px-2 py-1 text-sm font-medium text-red-500 hover:bg-red-50"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Leaves
