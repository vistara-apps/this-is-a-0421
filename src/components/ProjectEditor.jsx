import React, { useState } from 'react'
import { ArrowLeft, Wand2, Download, Play, Settings } from 'lucide-react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { Input } from './ui/Input'
import { TemplateSelector } from './ui/TemplateSelector'
import { MediaPicker } from './ui/MediaPicker'
import { VideoPlayer } from './ui/VideoPlayer'
import { Modal } from './ui/Modal'

export function ProjectEditor({ project, onBack }) {
  const [prompt, setPrompt] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [selectedMedia, setSelectedMedia] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedVideo, setGeneratedVideo] = useState(null)
  const [showDownloadModal, setShowDownloadModal] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)
    
    // Simulate AI video generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setGeneratedVideo({
      url: '/demo-video.mp4',
      duration: 30,
      resolution: '1920x1080'
    })
    setIsGenerating(false)
  }

  const handleDownload = () => {
    setShowDownloadModal(true)
  }

  const confirmDownload = () => {
    // Simulate download
    console.log('Downloading video...')
    setShowDownloadModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="heading">{project.projectName}</h1>
            <p className="text-sm text-gray-600">AI Video Generation Studio</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {generatedVideo && (
            <Button variant="outline" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          )}
          <Button onClick={handleGenerate} disabled={isGenerating}>
            <Wand2 className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating...' : 'Generate Video'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Controls */}
        <div className="lg:col-span-1 space-y-6">
          {/* Text Prompt */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">AI Prompt</h3>
            <div className="space-y-4">
              <Input
                placeholder="Describe your video idea..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[100px]"
                multiline
              />
              <div className="text-sm text-gray-500">
                Example: "A modern product showcase with smooth transitions, professional lighting, and upbeat background music"
              </div>
            </div>
          </Card>

          {/* Template Selection */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Video Template</h3>
            <TemplateSelector
              selected={selectedTemplate}
              onChange={setSelectedTemplate}
            />
          </Card>

          {/* Brand Settings */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Brand Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Logo</label>
                <div className="mt-1 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Settings className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Upload your logo</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Primary Color</label>
                  <input
                    type="color"
                    className="mt-1 w-full h-10 rounded border"
                    defaultValue="#3B82F6"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Accent Color</label>
                  <input
                    type="color"
                    className="mt-1 w-full h-10 rounded border"
                    defaultValue="#F59E0B"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Panel - Preview and Media */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Preview */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Video Preview</h3>
            {isGenerating ? (
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Wand2 className="h-12 w-12 text-primary animate-spin mx-auto mb-4" />
                  <p className="text-lg font-medium">Generating your video...</p>
                  <p className="text-sm text-gray-600">This may take a few moments</p>
                </div>
              </div>
            ) : generatedVideo ? (
              <VideoPlayer src={generatedVideo.url} />
            ) : (
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium">No video generated yet</p>
                  <p className="text-sm text-gray-600">Add a prompt and click Generate to create your video</p>
                </div>
              </div>
            )}
          </Card>

          {/* Media Library */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Media Library</h3>
            <MediaPicker
              selected={selectedMedia}
              onChange={setSelectedMedia}
            />
          </Card>
        </div>
      </div>

      {/* Download Modal */}
      <Modal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
        title="Download Video"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Your video is ready for download. Choose your preferred format and quality.
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">MP4 - Full HD (1920x1080)</p>
                <p className="text-sm text-gray-600">Best quality, larger file size</p>
              </div>
              <Button variant="outline" onClick={confirmDownload}>
                Download
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">MP4 - HD (1280x720)</p>
                <p className="text-sm text-gray-600">Good quality, smaller file size</p>
              </div>
              <Button variant="outline" onClick={confirmDownload}>
                Download
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}