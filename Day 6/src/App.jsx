import { useState } from 'react'
import Header from './components/Header.jsx'
import ProjectTable from './components/ProjectTable.jsx'
import Sidebar from './components/Sidebar.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import { useEmployees } from './hooks/useEmployees.js'

const projects = [
  { id: 1, name: 'Atlas', owner: 'Alex', status: 'Active' },
  { id: 2, name: 'Beacon', owner: 'Jamie', status: 'Active' },
  { id: 3, name: 'Cedar', owner: 'Sam', status: 'Completed' },
]

const departments = ['Engineering', 'Operations', 'Support']
const statuses = ['Active', 'Inactive']

const emptyForm = {
  name: '',
  email: '',
  department: '',
  status: 'Active',
}

function validateEmployee(form, employees, editingId) {
  const errors = {}
  const name = form.name.trim()
  const email = form.email.trim()

  if (!name) {
    errors.name = 'Enter an employee name.'
  }

  if (!email) {
    errors.email = 'Enter an email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  } else if (
    employees.some(
      (employee) =>
        String(employee.id) !== String(editingId) &&
        employee.email.toLowerCase() === email.toLowerCase(),
    )
  ) {
    errors.email = 'An employee with this email already exists.'
  }

  if (!departments.includes(form.department)) {
    errors.department = 'Select a department.'
  }

  if (!statuses.includes(form.status)) {
    errors.status = 'Select a valid status.'
  }

  return errors
}

function App() {
  const [page, setPage] = useState('employees')
  const {
    employees,
    loading,
    pending,
    loadError,
    mutationError,
    reload,
    create,
    update,
    remove,
  } = useEmployees()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const activeEmployeeCount = employees.filter(
    (employee) => employee.status === 'Active',
  ).length
  const inactiveEmployeeCount = employees.length - activeEmployeeCount

  function updateField(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  function resetForm() {
    setForm(emptyForm)
    setErrors({})
    setEditingId(null)
    setShowForm(false)
  }

  async function submitEmployee(event) {
    event.preventDefault()
    const validationErrors = validateEmployee(form, employees, editingId)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const employee = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      department: form.department,
      status: form.status,
    }

    try {
      if (editingId === null) {
        await create(employee)
      } else {
        await update(editingId, employee)
      }
      resetForm()
    } catch {
      // The hook exposes the mutation error in the page.
    }
  }

  function editEmployee(employee) {
    setShowForm(true)
    setEditingId(employee.id)
    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      status: employee.status,
    })
    setErrors({})
    document.getElementById('employee-name')?.focus()
  }

  async function deleteEmployee(employee) {
    if (!window.confirm(`Delete ${employee.name}? This action cannot be undone.`)) {
      return
    }

    try {
      await remove(employee.id)
      if (String(editingId) === String(employee.id)) {
        resetForm()
      }
    } catch {
      // The hook exposes the mutation error in the page.
    }
  }

  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard__layout">
        <Sidebar page={page} onNavigate={setPage} />
        <main className="dashboard__content">
          {page === 'dashboard' ? (
            <Dashboard projects={projects} />
          ) : (
            <section aria-labelledby="employees-heading" className="employee-page">
              <button
                className="add-employee"
                type="button"
                onClick={() => {
                  resetForm()
                  setShowForm(true)
                }}
              >
                <span aria-hidden="true">+</span> Add employee
              </button>
              {mutationError && (
                <p className="api-status api-status--error" role="alert">{mutationError}</p>
              )}
              {showForm && (
              <form className="employee-form" onSubmit={submitEmployee} noValidate>
                <div className="employee-form__heading">
                  <h2 id="employees-heading">Employee details</h2>
                  <p className="employee-counts" role="status" aria-live="polite">
                    Total: {employees.length} | Active: {activeEmployeeCount} | Inactive: {inactiveEmployeeCount}
                  </p>
                </div>
                <div className="fields">
                  <label>
                    <span>Name:</span>
                    <input
                      autoComplete="name"
                      id="employee-name"
                      name="name"
                      onChange={updateField}
                      value={form.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
                  </label>
                  <label>
                    <span>Email:</span>
                    <input
                      autoComplete="email"
                      name="email"
                      onChange={updateField}
                      type="email"
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
                  </label>
                  <label>
                    <span>Department:</span>
                    <select
                      name="department"
                      onChange={updateField}
                      value={form.department}
                      aria-invalid={Boolean(errors.department)}
                      aria-describedby={errors.department ? 'department-error' : undefined}
                    >
                      <option value="">Select department</option>
                      {departments.map((department) => (
                        <option key={department} value={department}>{department}</option>
                      ))}
                    </select>
                    {errors.department && <span className="field-error" id="department-error">{errors.department}</span>}
                  </label>
                  <label>
                    <span>Status:</span>
                    <select
                      name="status"
                      onChange={updateField}
                      value={form.status}
                      aria-invalid={Boolean(errors.status)}
                      aria-describedby={errors.status ? 'status-error' : undefined}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    {errors.status && <span className="field-error" id="status-error">{errors.status}</span>}
                  </label>
                </div>
                <div className="form-actions">
                  <button className="button" type="submit" disabled={pending || loading}>
                    {pending ? 'Saving...' : 'Submit / Save'}
                  </button>
                  <button className="button button--secondary" onClick={resetForm} type="button" disabled={pending}>
                    Reset / Cancel
                  </button>
                </div>
              </form>
              )}

              <section className="employee-list" aria-label="Employee list">
                <div
                  className="table-scroll"
                  role="region"
                  aria-label="Employee list table"
                  tabIndex="0"
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Department</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td className="empty-state" colSpan="4">Loading employees...</td>
                        </tr>
                      ) : loadError ? (
                        <tr>
                          <td className="empty-state" colSpan="4">Employees could not be loaded.</td>
                        </tr>
                      ) : employees.length === 0 ? (
                        <tr>
                          <td className="empty-state" colSpan="4">No employees to display.</td>
                        </tr>
                      ) : (
                        employees.map((employee) => (
                          <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.department}</td>
                            <td>{employee.status}</td>
                            <td>
                              <div className="row-actions">
                                <button
                                  aria-label={`Edit ${employee.name}`}
                                  className="text-button"
                                  onClick={() => editEmployee(employee)}
                                  type="button"
                                  disabled={pending}
                                >
                                  Edit
                                </button>
                                <span aria-hidden="true">/</span>
                                <button
                                  aria-label={`Delete ${employee.name}`}
                                  className="text-button text-button--danger"
                                  onClick={() => deleteEmployee(employee)}
                                  type="button"
                                  disabled={pending}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="api-status-line" role="status" aria-live="polite">
                <span>API status: {loading ? 'loading' : loadError ? 'error' : 'loaded'}</span>
                <span aria-hidden="true"> | </span>
                <button className="retry-button" type="button" onClick={reload}>
                  Retry on failure
                </button>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}

function Dashboard({ projects }) {
  const activeCount = projects.filter((project) => project.status === 'Active').length
  const completedCount = projects.filter((project) => project.status === 'Completed').length

  return (
    <>
      <section className="summary" aria-label="Project summary">
        <SummaryCard label="Projects" value={projects.length} />
        <SummaryCard label="Active" value={activeCount} />
        <SummaryCard label="Completed" value={completedCount} />
      </section>
      <ProjectTable projects={projects} />
    </>
  )
}

export default App
