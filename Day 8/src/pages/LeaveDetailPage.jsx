import { useEffect, useState } from 'react'
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { getLeave } from '../services/leavesService'

export default function LeaveDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [leave, setLeave] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await getLeave(id)
      setLeave(data)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load leave request.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [id])

  if (loading) return <Box className="table-state"><CircularProgress size={28} /> Loading leave request...</Box>

  return (
    <section>
      <Button onClick={() => navigate('/leaves')}>&larr; Leave requests</Button>
      {error && <Alert severity="error" action={<Button onClick={load}>Retry</Button>}>{error}</Alert>}
      {leave && (
        <Box className="leave-detail">
          <Typography variant="h5" component="h2">Leave request details</Typography>
          <dl>
            <dt>Employee</dt><dd>{leave.employee}</dd>
            <dt>Start date</dt><dd>{leave.start_date}</dd>
            <dt>End date</dt><dd>{leave.end_date}</dd>
            <dt>Reason</dt><dd>{leave.reason}</dd>
            <dt>Status</dt><dd>{leave.status}</dd>
          </dl>
        </Box>
      )}
    </section>
  )
}
