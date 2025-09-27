import React from 'react'
import { Plus, Play, Calendar, Clock } from 'lucide-react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { useProject } from '../contexts/ProjectContext'
import { useUser } from '../contexts/UserContext'

export function Dashboard({ onCreateProject }) {
  const { projects } = useProject()
  const { user } = useUser()

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="display">Welcome back!</h1>
          <p className="body text-gray-600 mt-2">
            Create stunning videos with AI-powered generation and branded templates.
          </p>
        </div>
        <Button onClick={onCreateProject} className="flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Create New Video</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Projects</p>
              <p className="text-3xl font-bold text-primary">{projects.length}</p>
            </div>
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Play className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Videos Generated</p>
              <p className="text-3xl font-bold text-accent">
                {projects.filter(p => p.generatedVideoUrl).length}
              </p>
            </div>
            <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-accent" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Plan</p>
              <p className="text-3xl font-bold text-green-600">{user.subscriptionTier}</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Projects */}
      <div>
        <h2 className="heading mb-6">Recent Projects</h2>
        {projects.length === 0 ? (
          <Card className="p-12 text-center">
            <Play className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-600 mb-6">
              Get started by creating your first AI-generated video project.
            </p>
            <Button onClick={onCreateProject}>Create Your First Video</Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.projectId} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-100 flex items-center justify-center">
                  {project.generatedVideoUrl ? (
                    <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Play className="h-12 w-12 text-white drop-shadow-lg" />
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <Clock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Generating...</p>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{project.projectName}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Created {formatDate(project.createdAt)}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      project.generatedVideoUrl 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.generatedVideoUrl ? 'Complete' : 'Processing'}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}