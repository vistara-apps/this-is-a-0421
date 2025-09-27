import React from 'react'
import { Sparkles, Video, User, Settings } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export function AppShell({ children }) {
  const { user } = useUser()

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-text">VideoSpark</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-text hover:text-primary px-3 py-2 text-sm font-medium">
                Dashboard
              </a>
              <a href="#" className="text-text hover:text-primary px-3 py-2 text-sm font-medium">
                Templates
              </a>
              <a href="#" className="text-text hover:text-primary px-3 py-2 text-sm font-medium">
                Media Library
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.subscriptionTier} Plan</span>
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-400" />
                <span className="text-sm font-medium">{user.email}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}