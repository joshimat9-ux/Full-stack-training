import { useEffect, useMemo, useState } from 'react'
import { Alert, Box, Button, CircularProgress, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { createLeave, deleteLeave, listLeaves, updateLeave } from '../services/leavesService'
import { employeesService } from '../services/employeesService'

const statuses = ['Pending', 'Approved', 'Rejected']
const blank = { employee: '', start_date: '', end_date: '', reason: '', status: 'Pending' }

export default function LeavesPage() {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [filter, setFilter] = useState('All statuses')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(blank)
  const [employees, setEmployees] = useState([])
  const [employeesError, setEmployeesError] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await listLeaves()
      setLeaves(Array.isArray(data) ? data : [])
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load leave requests.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    employeesService.list()
      .then(setEmployees)
      .catch((requestError) => setEmployeesError(requestError.message || 'Unable to load employees.'))
  }, [])

  function reset() {
    setForm(blank)
    setEditingId(null)
    setShowForm(false)
    setFormError('')
  }

  function edit(leave) {
    setEditingId(leave.id)
    setForm({
      employee: leave.employee || '',
      start_date: leave.start_date || '',
      end_date: leave.end_date || '',
      reason: leave.reason || '',
      status: leave.status || 'Pending',
    })
    setShowForm(true)
  }

  async function submit(event) {
    event.preventDefault()
    if (!form.employee.trim() || !form.start_date || !form.end_date || !form.reason.trim()) {
      setFormError('All fields are required.')
      return
    }
    if (form.end_date < form.start_date) {
      setFormError('End date cannot be before start date.')
      return
    }
    setPending(true)
    setFormError('')
    try {
      const payload = { ...form, employee: form.employee.trim(), reason: form.reason.trim() }
      if (editingId == null) await createLeave(payload)
      else await updateLeave(editingId, payload)
      reset()
      await load()
    } catch (requestError) {
      setFormError(requestError.response?.data?.message || 'Unable to save leave request.')
    } finally {
      setPending(false)
    }
  }

  async function remove(leave) {
    if (!window.confirm(`Delete leave request for ${leave.employee}?`)) return
    setPending(true)
    setError('')
    try {
      await deleteLeave(leave.id)
      await load()
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete leave request.')
    } finally {
      setPending(false)
    }
  }

  const filtered = useMemo(() => leaves.filter((leave) =>
    (filter === 'All statuses' || leave.status === filter) &&
    `${leave.employee} ${leave.reason}`.toLowerCase().includes(search.toLowerCase())
  ), [leaves, filter, search])

  const counts = useMemo(() => ({
    total: leaves.length,
    Pending: leaves.filter((leave) => leave.status === 'Pending').length,
    Approved: leaves.filter((leave) => leave.status === 'Approved').length,
    Rejected: leaves.filter((leave) => leave.status === 'Rejected').length,
  }), [leaves])

  return (
    <section className="leave-page">
      <Box className="summary-cards">
        <Box className="summary-card"><strong>Requests</strong><b>{counts.total}</b></Box>
        <Box className="summary-card"><strong>Pending</strong><b>{counts.Pending}</b></Box>
        <Box className="summary-card"><strong>Approved</strong><b>{counts.Approved}</b></Box>
        <Box className="summary-card"><strong>Rejected</strong><b>{counts.Rejected}</b></Box>
      </Box>

      <Box className="leave-toolbar">
        <TextField
          className="leave-search"
          size="small"
          placeholder="Search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          inputProps={{ 'aria-label': 'Search leave requests' }}
        />
        <Box component="span" className="filter-prefix"> / filter:</Box>
        <TextField select size="small" className="leave-status-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
          {['All statuses', ...statuses].map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
        </TextField>
      </Box>

      <Button className="add-leave" onClick={() => { reset(); setShowForm(true) }} disabled={pending}>
        + Add leave request
      </Button>

      {error && <Alert severity="error" className="api-alert" action={<Button onClick={load}>Retry</Button>}>{error}</Alert>}
      {employeesError && <Alert severity="error" className="api-alert">{employeesError}</Alert>}
      {formError && <Alert severity="warning" className="api-alert">{formError}</Alert>}

      <Box className="leave-table-wrap">
        {showForm && (
          <Box component="form" className="leave-form" onSubmit={submit}>
            <Typography variant="h6">{editingId == null ? 'New leave request' : 'Edit leave request'}</Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                select
                className="leave-employee-field"
                label="Employee"
                value={form.employee}
                onChange={(event) => setForm({ ...form, employee: event.target.value })}
                required
                disabled={employees.length === 0}
              >
                {employees.map((employee) => (
                  <MenuItem key={employee.id} value={employee.name || employee.employee || ''}>
                    {employee.name || employee.employee || 'Unnamed employee'}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                className="leave-date-field"
                label="Start date"
                type="date"
                value={form.start_date}
                onChange={(event) => setForm({ ...form, start_date: event.target.value })}
                slotProps={{ inputLabel: { shrink: true } }}
                required
              />
              <TextField
                className="leave-date-field"
                label="End date"
                type="date"
                value={form.end_date}
                onChange={(event) => setForm({ ...form, end_date: event.target.value })}
                slotProps={{ inputLabel: { shrink: true } }}
                required
              />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField label="Reason" value={form.reason} onChange={(event) => setForm({ ...form, reason: event.target.value })} required />
              <TextField select label="Status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                {statuses.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
              </TextField>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button type="submit" variant="contained" disabled={pending}>{pending ? 'Saving...' : 'Save'}</Button>
              <Button onClick={reset} disabled={pending}>Cancel</Button>
            </Stack>
          </Box>
        )}
        {loading ? (
          <Box className="table-state"><CircularProgress size={28} /> Loading leave requests...</Box>
        ) : (
          <table className="leave-table">
            <thead><tr><th>Employee</th><th>Start</th><th>End</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="5" className="empty-state">No leave requests match this view.</td></tr>
              ) : filtered.map((leave) => (
                <tr key={leave.id}>
                  <td><Button className="employee-link" onClick={() => navigate(`/leaves/${leave.id}`)}>{leave.employee}</Button></td>
                  <td>{leave.start_date}</td><td>{leave.end_date}</td><td>{leave.status}</td>
                  <td className="row-actions">
                    <Button size="small" onClick={() => edit(leave)} disabled={pending}>Edit</Button>
                    <span>/</span>
                    <Button size="small" onClick={() => remove(leave)} disabled={pending}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Box>
    </section>
  )
}
