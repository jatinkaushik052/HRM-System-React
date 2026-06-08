import { AppContext } from './appContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialEmployees } from '../data/employees'
import { initialDepartments } from '../data/departments'
import { initialLeaves } from '../data/leaves'
import { initialAttendance } from '../data/attendance'
import { getRole } from '../data/roles'

const defaultSettings = {
  companyName: 'Acme Corp',
  email: 'hr@acme.com',
  currency: 'INR',
  workingHours: 8,
  leaveQuota: 24,
  emailNotifications: true,
}

const nextId = (list) => (list.length ? Math.max(...list.map((i) => i.id)) + 1 : 1)

export function AppProvider({ children }) {
  const [user, setUser] = useLocalStorage('hrm_user', null)
  const [employees, setEmployees] = useLocalStorage('hrm_employees', initialEmployees)
  const [departments, setDepartments] = useLocalStorage('hrm_departments', initialDepartments)
  const [leaves, setLeaves] = useLocalStorage('hrm_leaves', initialLeaves)
  const [attendance, setAttendance] = useLocalStorage('hrm_attendance', initialAttendance)
  const [settings, setSettings] = useLocalStorage('hrm_settings', defaultSettings)

  const addEmployee = (employee) => {
    setEmployees((prev) => [...prev, { ...employee, id: nextId(prev) }])
  }

  const updateEmployee = (employee) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === employee.id ? employee : e)),
    )
  }

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id))
  }

  const addDepartment = (dept) => {
    setDepartments((prev) => [...prev, { ...dept, id: nextId(prev) }])
  }

  const deleteDepartment = (id) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id))
  }

  const applyLeave = (leave) => {
    setLeaves((prev) => [...prev, { ...leave, id: nextId(prev) }])
  }

  const updateLeaveStatus = (id, status) => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
  }

  const checkInOut = (employeeName) => {
    const today = new Date().toISOString().slice(0, 10)
    const time = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    setAttendance((prev) => {
      const existing = prev.find(
        (a) => a.employeeName === employeeName && a.date === today,
      )
      if (!existing) {
        return [
          ...prev,
          {
            id: nextId(prev),
            employeeName,
            date: today,
            checkIn: time,
            checkOut: '',
            status: 'Present',
          },
        ]
      }
      return prev.map((a) => (a === existing ? { ...a, checkOut: time } : a))
    })
  }

  const login = (data) => {
    if (data.role === 'employee') {
      const emp = employees[0]
      setUser({
        name: emp?.name || 'Employee',
        email: data.email,
        role: 'employee',
        employeeId: emp?.id ?? null,
      })
    } else {
      setUser({
        name: data.role === 'admin' ? 'Admin User' : 'HR Manager',
        email: data.email,
        role: data.role,
        employeeId: null,
      })
    }
  }

  const register = (data) => {
    const isEmployee = data.role === 'employee'
    const emp = employees[0]
    setUser({
      name: isEmployee ? emp?.name || data.name : data.name,
      email: data.email,
      role: data.role,
      employeeId: isEmployee ? emp?.id ?? null : null,
    })
  }

  const logout = () => setUser(null)

  const roleConfig = user ? getRole(user.role) : null
  const permissions = roleConfig?.permissions ?? null
  const currentEmployee = user
    ? employees.find((e) => e.id === user.employeeId) ?? null
    : null

  const value = {
    user,
    roleConfig,
    permissions,
    currentEmployee,
    login,
    register,
    logout,
    employees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    departments,
    addDepartment,
    deleteDepartment,
    leaves,
    applyLeave,
    updateLeaveStatus,
    attendance,
    checkInOut,
    settings,
    setSettings,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
