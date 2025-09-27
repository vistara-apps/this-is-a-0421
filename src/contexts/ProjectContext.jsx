import React, { createContext, useContext, useState } from 'react'

const ProjectContext = createContext()

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([
    {
      projectId: '1',
      projectName: 'Product Launch Video',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T14:30:00Z',
      generatedVideoUrl: '/demo-video.mp4',
      assets: []
    },
    {
      projectId: '2',
      projectName: 'Social Media Campaign',
      createdAt: '2024-01-14T09:00:00Z',
      updatedAt: '2024-01-14T16:45:00Z',
      generatedVideoUrl: null,
      assets: []
    }
  ])

  const addProject = (project) => {
    setProjects(prev => [...prev, project])
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => 
      prev.map(p => p.projectId === projectId ? { ...p, ...updates } : p)
    )
  }

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject }}>
      {children}
    </ProjectContext.Provider>
  )
}

export const useProject = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}