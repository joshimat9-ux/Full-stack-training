import { useMemo, useState } from 'react'
import { Box, Link as MuiLink, MenuItem, TextField, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'

export default function ProjectsPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const statuses = useMemo(
    () => [...new Set(projects.map((project) => project.status))],
    [],
  )

  const visibleProjects = useMemo(() => projects.filter((project) => {
    const matchesName = project.name.toLowerCase().includes(search.trim().toLowerCase())
    const matchesStatus = status === 'All' || project.status === status
    return matchesName && matchesStatus
  }), [search, status])

  return (
    <section className="projects-page">
      <Typography variant="h4" component="h2" className="page-title">Project workspace</Typography>
      <Box className="project-filter">
        <TextField
          label="Search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          size="small"
        />
        <TextField
          select
          label="Filter"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          size="small"
        >
          <MenuItem value="All">All statuses</MenuItem>
          {statuses.map((projectStatus) => (
            <MenuItem key={projectStatus} value={projectStatus}>{projectStatus}</MenuItem>
          ))}
        </TextField>
        <Typography component="span">Search / filter: {status === 'All' ? 'All statuses' : status}</Typography>
      </Box>
      <Box className="table-wrap">
        <table className="project-table">
          <thead>
            <tr><th>Project</th><th>Owner</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {visibleProjects.map((project) => (
              <tr key={project.id}>
                <td>{project.name}</td>
                <td>{project.owner}</td>
                <td>{project.status}</td>
                <td>
                  <MuiLink component={Link} to={`/projects/${project.id}`}>View</MuiLink>
                </td>
              </tr>
            ))}
            {visibleProjects.length === 0 && (
              <tr><td colSpan="4" className="empty-state">No projects match the filters.</td></tr>
            )}
          </tbody>
        </table>
      </Box>
    </section>
  )
}
