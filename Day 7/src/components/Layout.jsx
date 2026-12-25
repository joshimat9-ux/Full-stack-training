import { AppBar, Box, Button, Toolbar, Typography, useMediaQuery } from '@mui/material'
import { NavLink, Outlet } from 'react-router-dom'

const links = [
  ['Dashboard', '/'],
  ['Employees', '/employees'],
  ['Projects', '/projects'],
]

export default function Layout() {
  const mobile = useMediaQuery('(max-width:760px)')

  return (
    <Box className="app-shell">
      <AppBar position="static" elevation={0} className="topbar">
        <Toolbar>
          <Typography variant={mobile ? 'h5' : 'h4'} component="h1" fontWeight={700}>
            Project workspace
          </Typography>
        </Toolbar>
      </AppBar>
      <Box className="workspace-layout">
        <Box component="aside" className="sidebar">
          <Typography component="h2" variant="h6" fontWeight={700} className="sidebar-title">
            WORKSPACE
          </Typography>
          <Box component="nav" className="sidebar-nav" aria-label="Workspace navigation">
            {links.map(([label, to]) => (
              <Button
                component={NavLink}
                to={to}
                end={to === '/'}
                key={to}
                className="sidebar-link"
              >
                {label}
              </Button>
            ))}
          </Box>
        </Box>
        <Box component="main" className="page-content">
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}
