# HRM System

A simple **Human Resource Management (HRM)** system built with **React + Vite + Tailwind CSS**. It supports **role-based access** (Admin / HR / Employee), employee management, departments, leave management, attendance, profiles and settings. All data is **persisted in the browser's localStorage**, so it survives page refreshes.

> Note: This is a **frontend-only** application. There is no backend — authentication and data are mocked and stored locally in the browser.

---

## Tech Stack

- **React 19** — UI library
- **Vite 8** — build tool & dev server
- **Tailwind CSS v4** — styling (via `@tailwindcss/vite`)
- **ESLint** — linting

---

## Getting Started

```bash
# install dependencies
npm install

# start dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview

# run linter
npm run lint
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## Authentication

- On first load you see a **Login** screen. You can also switch to **Register**.
- Auth is **mocked** — any valid email/password works.
- On the login/register form you choose a **Role** (`Admin`, `HR`, or `Employee`). The whole app adapts to the selected role.
- The logged-in user is saved in localStorage, so you stay logged in after a refresh until you click **Logout**.

---

## Roles & Permissions

| Feature              | Admin | HR  | Employee |
| -------------------- | :---: | :-: | :------: |
| Dashboard            |  ✅   | ✅  |   ✅     |
| Employees (view)     |  ✅   | ✅  |   ❌     |
| Employees – Add      |  ✅   | ✅  |   ❌     |
| Employees – Edit     |  ✅   | ✅  |   ❌     |
| Employees – Delete   |  ✅   | ❌  |   ❌     |
| Departments          |  ✅   | ❌  |   ❌     |
| Leave – Approve/Reject | ✅ | ✅  |   ❌     |
| Leave – Apply        |  ❌   | ❌  |   ✅     |
| Attendance (team)    |  ✅   | ✅  |   ❌     |
| Attendance (self)    |  ❌   | ❌  |   ✅     |
| My Profile           |  ❌   | ❌  |   ✅     |
| Settings             |  ✅   | ❌  |   ❌     |

The sidebar navigation automatically shows only the pages each role is allowed to access.

---

## Features by Module

### Dashboard (all roles)
- Role-aware welcome banner showing the user's name and role.
- Stat cards: total employees, active, on-leave, departments.
- List of recent joinees.

### Employees (Admin, HR)
- Searchable table (by name, email, department, role).
- Add / Edit employees via a modal form with validation.
- Delete employees (Admin only).
- Status badges: Active / On Leave / Inactive.

### Departments (Admin)
- Card grid of departments with head, description and live member count.
- Add a new department (inline form) and delete existing ones.

### Leave Management (role-aware)
- **Admin / HR:** see all leave requests, approve/reject pending ones, view pending/approved/rejected stats.
- **Employee:** apply for leave (type, dates, reason) and view their own requests.

### Attendance (role-aware)
- **Admin / HR:** today's team attendance overview with present / on-leave / absent stats.
- **Employee:** Check In / Check Out for the day and view personal attendance history.

### My Profile (Employee)
- Personal information and job details for the logged-in employee.

### Settings (Admin)
- Company settings: name, support email, currency, working hours, annual leave quota, and email notification preference.

---

## Project Structure

```
src/
├── App.jsx                     # Root: auth gate, role routing, global state & handlers
├── main.jsx                    # React entry point
├── index.css                   # Tailwind import
│
├── hooks/
│   └── useLocalStorage.js      # Persist state to localStorage
│
├── data/                       # Seed data & config
│   ├── employees.js            # Employees + department name list
│   ├── departments.js          # Department records
│   ├── leaves.js               # Leave types + leave requests
│   ├── attendance.js           # Attendance records
│   └── roles.js                # Roles, allowed pages & permissions
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx         # Role-filtered navigation + logout
│   │   └── Header.jsx          # Page title + user info
│   └── common/
│       ├── StatCard.jsx        # Reusable stat card
│       └── EmployeeModal.jsx   # Add/Edit employee form (reused for both)
│
└── pages/
    ├── Login.jsx               # Login screen (with role selector)
    ├── Register.jsx            # Registration screen (with role selector)
    ├── Dashboard.jsx           # Role-aware dashboard
    ├── Employees.jsx           # Employee list + CRUD (permission-based)
    ├── Departments.jsx         # Department management
    ├── Leaves.jsx              # Leave management (apply vs approve)
    ├── Attendance.jsx          # Attendance (team vs self)
    ├── Profile.jsx             # Employee profile
    └── Settings.jsx            # Company settings
```

---

## Data Persistence

All state is stored in the browser's localStorage under these keys:

| Key               | Description              |
| ----------------- | ------------------------ |
| `hrm_user`        | Logged-in user session   |
| `hrm_employees`   | Employee records         |
| `hrm_departments` | Department records       |
| `hrm_leaves`      | Leave requests           |
| `hrm_attendance`  | Attendance records       |
| `hrm_settings`    | Company settings         |

To reset the app to its seed data, clear these keys via the browser DevTools → **Application → Local Storage**, then refresh.

---

## Notes & Limitations

- Frontend-only: roles and data are **not** enforced by a backend. This is for demo/learning purposes.
- The **Employee** login is mapped to the first seed employee so that profile, leaves and attendance show realistic data.
- Newly added departments do not automatically appear in the employee form's department dropdown (the dropdown uses a static list).
