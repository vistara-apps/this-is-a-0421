import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { ProjectEditor } from './components/ProjectEditor'
import { UserProvider } from './contexts/UserContext'
import { ProjectProvider } from './contexts/ProjectContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [currentProject, setCurrentProject] = useState(null)

  const handleCreateProject = () => {
    setCurrentView('editor')
    setCurrentProject({
      projectId: Date.now().toString(),
      projectName: 'New Video Project',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      generatedVideoUrl: null,
      assets: []
    })
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
    setCurrentProject(null)
  }

  return (
    <UserProvider>
      <ProjectProvider>
        <AppShell>
          {currentView === 'dashboard' ? (
            <Dashboard onCreateProject={handleCreateProject} />
          ) : (
            <ProjectEditor 
              project={currentProject}
              onBack={handleBackToDashboard}
            />
          )}
        </AppShell>
      </ProjectProvider>
    </UserProvider>
  )
}

export default App