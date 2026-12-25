import { useState } from 'react'
import {
  Alert, Box, Button, MenuItem, Stack, TextField, Typography,
} from '@mui/material'
import { useEmployees } from '../hooks/useEmployees.js'

const emptyForm = { name: '', email: '', department: '', status: 'Active' }

export default function EmployeesPage() {
  const { employees, loading, pending, loadError, mutationError, reload, create, update, remove } = useEmployees()
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formError, setFormError] = useState('')

  function reset() {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(false)
    setFormError('')
  }

  function edit(employee) {
    setEditingId(employee.id)
    setForm({
      name: employee.name || '',
      email: employee.email || '',
      department: employee.department || '',
      status: employee.status || 'Active',
    })
    setShowForm(true)
  }

  async function submit(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.department) {
      setFormError('Name, email, and department are required.')
      return
    }
    const payload = { ...form, name: form.name.trim(), email: form.email.trim().toLowerCase() }
    try {
      if (editingId == null) await create(payload)
      else await update(editingId, payload)
      reset()
    } catch {
      // Mutation error is displayed by the hook.
    }
  }

  async function deleteEmployee(employee) {
    if (!window.confirm(`Delete ${employee.name}?`)) return
    try {
      await remove(employee.id)
      if (String(editingId) === String(employee.id)) reset()
    } catch {
      // Mutation error is displayed by the hook.
    }
  }

  return (
    <section>
      <Typography variant="h4" component="h2" className="page-title">API-driven employee directory</Typography>
      <Button variant="text" className="add-employee" onClick={() => { reset(); setShowForm(true) }}>
        + Add employee
      </Button>
      {loadError && <Alert severity="error" action={<Button onClick={reload}>Retry</Button>}>{loadError}</Alert>}
      {mutationError && <Alert severity="error" className="api-alert">{mutationError}</Alert>}
      {formError && <Alert severity="warning" className="api-alert">{formError}</Alert>}
      {showForm && (
        <Box component="form" onSubmit={submit} className="employee-form">
          <Typography variant="h6">{editingId == null ? 'New employee' : 'Edit employee'}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Name" name="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            <TextField label="Email" name="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </Stack>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField select label="Department" value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })} required>
              {['Engineering', 'Operations', 'Support'].map((department) => <MenuItem key={department} value={department}>{department}</MenuItem>)}
            </TextField>
            <TextField select label="Status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              {['Active', 'Inactive'].map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
            </TextField>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" disabled={pending || loading}>{pending ? 'Saving...' : 'Save'}</Button>
            <Button type="button" onClick={reset} disabled={pending}>Cancel</Button>
          </Stack>
        </Box>
      )}
      <Box className="table-wrap">
        <table className="project-table employee-table">
          <thead><tr><th>Name</th><th>Department</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {loading && <tr><td colSpan="4" className="empty-state">Loading employees...</td></tr>}
            {!loading && loadError && <tr><td colSpan="4" className="empty-state">Employees could not be loaded.</td></tr>}
            {!loading && !loadError && employees.length === 0 && <tr><td colSpan="4" className="empty-state">No employees to display.</td></tr>}
            {!loading && !loadError && employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.name}</td><td>{employee.department}</td><td>{employee.status}</td>
                <td className="row-actions">
                  <Button size="small" onClick={() => edit(employee)} disabled={pending}>Edit</Button>
                  <span>/</span>
                  <Button size="small" color="inherit" onClick={() => deleteEmployee(employee)} disabled={pending}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      <Typography className="api-status">API status: {loading ? 'loading' : loadError ? 'error' : 'loaded'} | <Button size="small" onClick={reload}>Retry on failure</Button></Typography>
    </section>
  )
}
