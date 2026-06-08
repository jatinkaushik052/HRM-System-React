function Header({ title, user, roleConfig }) {
  const name = user?.name || 'Admin User'
  const roleTitle = roleConfig?.title || 'HR Administrator'
  const initials = name
    .split(' ')
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
      <h1 className="text-xl font-semibold text-slate-800">{title}</h1>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-slate-700">{name}</p>
          <p className="text-xs text-slate-400">{roleTitle}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
          {initials}
        </div>
      </div>
    </header>
  )
}

export default Header
