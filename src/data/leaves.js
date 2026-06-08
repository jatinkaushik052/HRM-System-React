export const leaveTypes = [
  'Casual Leave',
  'Sick Leave',
  'Earned Leave',
  'Unpaid Leave',
]

export const initialLeaves = [
  {
    id: 1,
    employeeName: 'Sneha Iyer',
    type: 'Sick Leave',
    from: '2026-06-10',
    to: '2026-06-12',
    reason: 'Fever and rest advised by doctor.',
    status: 'Pending',
    appliedOn: '2026-06-05',
  },
  {
    id: 2,
    employeeName: 'Aarav Sharma',
    type: 'Casual Leave',
    from: '2026-06-15',
    to: '2026-06-16',
    reason: 'Personal work out of town.',
    status: 'Approved',
    appliedOn: '2026-06-02',
  },
  {
    id: 3,
    employeeName: 'Karan Singh',
    type: 'Earned Leave',
    from: '2026-06-20',
    to: '2026-06-25',
    reason: 'Family vacation.',
    status: 'Pending',
    appliedOn: '2026-06-06',
  },
  {
    id: 4,
    employeeName: 'Aarav Sharma',
    type: 'Sick Leave',
    from: '2026-05-28',
    to: '2026-05-28',
    reason: 'Migraine.',
    status: 'Rejected',
    appliedOn: '2026-05-27',
  },
]
