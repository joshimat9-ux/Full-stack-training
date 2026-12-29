import { Box, Link as MuiLink, Typography } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects.js'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)

  if (!project) {
    return (
      <section>
        <Typography variant="h4" component="h2">Project not found</Typography>
        <MuiLink component={Link} to="/projects">Back to projects</MuiLink>
      </section>
    )
  }

  return (
    <section>
      <Typography variant="h4" component="h2" className="page-title">{project.name}</Typography>
      <Box className="project-detail">
        <Typography><strong>Owner:</strong> {project.owner}</Typography>
        <Typography><strong>Status:</strong> {project.status}</Typography>
        <Typography><strong>Description:</strong> {project.description}</Typography>
      </Box>
      <MuiLink component={Link} to="/projects">Back to projects</MuiLink>
    </section>
  )
}
