import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import EmployeesPage from './pages/EmployeesPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import LeavesPage from './pages/LeavesPage.jsx'
import LeaveDetailPage from './pages/LeaveDetailPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/leaves" replace />} />
        <Route path="/leaves" element={<LeavesPage />} />
        <Route path="/leaves/:id" element={<LeaveDetailPage />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/leaves" replace />} />
      </Route>
    </Routes>
  )
}
