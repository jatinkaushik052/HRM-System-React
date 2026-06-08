export const roles = {
  admin: {
    label: 'Admin',
    title: 'Administrator',
    pages: ['dashboard', 'employees', 'departments', 'leaves', 'attendance', 'settings'],
    permissions: {
      canAdd: true,
      canEdit: true,
      canDelete: true,
      canApprove: true,
      selfService: false,
    },
  },
  hr: {
    label: 'HR',
    title: 'HR Manager',
    pages: ['dashboard', 'employees', 'leaves', 'attendance'],
    permissions: {
      canAdd: true,
      canEdit: true,
      canDelete: false,
      canApprove: true,
      selfService: false,
    },
  },
  employee: {
    label: 'Employee',
    title: 'Employee',
    pages: ['dashboard', 'leaves', 'attendance', 'profile'],
    permissions: {
      canAdd: false,
      canEdit: false,
      canDelete: false,
      canApprove: false,
      selfService: true,
    },
  },
}

export const roleOptions = Object.entries(roles).map(([value, config]) => ({
  value,
  label: config.label,
}))

export const getRole = (role) => roles[role] || roles.employee
