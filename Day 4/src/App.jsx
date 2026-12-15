import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import ProjectTable from './components/ProjectTable.jsx'

const projects = [
  { id: 1, name: 'Atlas', owner: 'Alex', status: 'Active' },
  { id: 2, name: 'Beacon', owner: 'Jamie', status: 'Active' },
  { id: 3, name: 'Cedar', owner: 'Sam', status: 'Completed' },
]

function App() {
  const activeCount = projects.filter(
    (project) => project.status === 'Active',
  ).length
  const completedCount = projects.filter(
    (project) => project.status === 'Completed',
  ).length

  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard__layout">
        <Sidebar />
        <main className="dashboard__content">
          <section className="summary" aria-label="Project summary">
            <SummaryCard label="Projects" value={projects.length} />
            <SummaryCard label="Active" value={activeCount} />
            <SummaryCard label="Completed" value={completedCount} />
          </section>
          <ProjectTable projects={projects} />
        </main>
      </div>
    </div>
  )
}

export default App
