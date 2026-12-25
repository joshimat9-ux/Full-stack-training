import { Card, CardContent, Grid, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'

export default function HomePage() {
  return (
    <section>
      <Typography variant="h5" component="h2" className="page-title">Dashboard</Typography>
      <Grid container spacing={2} className="dashboard-cards">
        <Grid item xs={12} sm={6}>
          <Card component={Link} to="/projects" className="dashboard-card">
            <CardContent>
              <Typography variant="h6">Projects</Typography>
              <Typography variant="h4">{projects.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card component={Link} to="/employees" className="dashboard-card">
            <CardContent>
              <Typography variant="h6">Employees</Typography>
              <Typography variant="h4">API directory</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </section>
  )
}
