import StatCard from '../components/common/StatCard'
import { useApp } from '../hooks/useApp'

const statusStyles = {
  Present: 'bg-green-100 text-green-700',
  Absent: 'bg-red-100 text-red-700',
  'On Leave': 'bg-amber-100 text-amber-700',
}

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        statusStyles[status] || statusStyles.Absent
      }`}
    >
      {status}
    </span>
  )
}

function Attendance() {
  const { attendance, user, permissions, checkInOut } = useApp()
  const selfService = permissions?.selfService
  const today = new Date().toISOString().slice(0, 10)

  const todayRecords = attendance.filter((a) => a.date === today)
  const present = todayRecords.filter((a) => a.status === 'Present').length
  const absent = todayRecords.filter((a) => a.status === 'Absent').length
  const onLeave = todayRecords.filter((a) => a.status === 'On Leave').length

  const myToday = attendance.find(
    (a) => a.employeeName === user?.name && a.date === today,
  )
  const myRecords = attendance
    .filter((a) => a.employeeName === user?.name)
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  const checkLabel = !myToday
    ? 'Check In'
    : !myToday.checkOut
      ? 'Check Out'
      : 'Completed'
  const checkDisabled = myToday && myToday.checkOut

  if (selfService) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-slate-500">Today · {today}</p>
            <p className="mt-1 text-lg font-semibold text-slate-800">
              {myToday
                ? `Checked in at ${myToday.checkIn || '—'}${
                    myToday.checkOut ? `, out at ${myToday.checkOut}` : ''
                  }`
                : 'You have not checked in yet'}
            </p>
          </div>
          <button
            onClick={() => checkInOut(user.name)}
            disabled={checkDisabled}
            className={`rounded-lg px-5 py-2.5 text-sm font-medium text-white ${
              checkDisabled
                ? 'cursor-not-allowed bg-slate-300'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {checkLabel}
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-lg font-semibold text-slate-800">
              My Attendance History
            </h2>
          </div>
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Check In</th>
                <th className="px-6 py-3 font-medium">Check Out</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-slate-400"
                  >
                    No attendance records.
                  </td>
                </tr>
              ) : (
                myRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-slate-600">{rec.date}</td>
                    <td className="px-6 py-4 text-slate-600">
                      {rec.checkIn || '—'}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {rec.checkOut || '—'}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={rec.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <StatCard
          label="Present Today"
          value={present}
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
          label="Absent"
          value={absent}
          icon="❌"
          accent="bg-red-100 text-red-600"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Today's Attendance · {today}
          </h2>
        </div>
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-3 font-medium">Employee</th>
              <th className="px-6 py-3 font-medium">Check In</th>
              <th className="px-6 py-3 font-medium">Check Out</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {todayRecords.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-slate-400">
                  No attendance records for today.
                </td>
              </tr>
            ) : (
              todayRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-700">
                    {rec.employeeName}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {rec.checkIn || '—'}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {rec.checkOut || '—'}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={rec.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Attendance
