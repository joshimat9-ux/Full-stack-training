function Sidebar({ page, onNavigate }) {
  return (
    <aside className="sidebar">
      <h2>WORKSPACE</h2>
      <nav aria-label="Workspace navigation">
        <button
          aria-current={page === 'dashboard' ? 'page' : undefined}
          className={page === 'dashboard' ? 'sidebar__link is-active' : 'sidebar__link'}
          onClick={() => onNavigate('dashboard')}
          type="button"
        >
          Dashboard
        </button>
        <button
          aria-current={page === 'employees' ? 'page' : undefined}
          className={page === 'employees' ? 'sidebar__link is-active' : 'sidebar__link'}
          onClick={() => onNavigate('employees')}
          type="button"
        >
          Employees
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
