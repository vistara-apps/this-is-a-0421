import React, { useState } from 'react'
import { Search, Image, Video, Music, Plus } from 'lucide-react'
import { Input } from './Input'
import { Button } from './Button'
import { Card } from './Card'

const mediaAssets = [
  { id: 1, type: 'image', url: '🌟', name: 'Abstract Stars', category: 'graphics' },
  { id: 2, type: 'image', url: '🎭', name: 'Business Meeting', category: 'business' },
  { id: 3, type: 'video', url: '🎬', name: 'City Timelapse', category: 'urban' },
  { id: 4, type: 'image', url: '🌅', name: 'Sunrise', category: 'nature' },
  { id: 5, type: 'music', url: '🎵', name: 'Upbeat Corporate', category: 'audio' },
  { id: 6, type: 'video', url: '📹', name: 'Product Demo', category: 'business' },
  { id: 7, type: 'image', url: '💡', name: 'Innovation', category: 'concepts' },
  { id: 8, type: 'music', url: '🎶', name: 'Ambient Background', category: 'audio' }
]

export function MediaPicker({ selected = [], onChange }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const filteredAssets = mediaAssets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTab = activeTab === 'all' || asset.type === activeTab
    return matchesSearch && matchesTab
  })

  const toggleAsset = (asset) => {
    const isSelected = selected.some(s => s.id === asset.id)
    if (isSelected) {
      onChange(selected.filter(s => s.id !== asset.id))
    } else {
      onChange([...selected, asset])
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'image': return <Image className="h-4 w-4" />
      case 'video': return <Video className="h-4 w-4" />
      case 'music': return <Music className="h-4 w-4" />
      default: return null
    }
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search media assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex space-x-2">
          {['all', 'image', 'video', 'music'].map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab(tab)}
              className="capitalize"
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      {/* Asset Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
        {filteredAssets.map((asset) => (
          <Card
            key={asset.id}
            className={`aspect-square cursor-pointer transition-all hover:shadow-md ${
              selected.some(s => s.id === asset.id)
                ? 'ring-2 ring-primary border-primary'
                : 'hover:border-gray-300'
            }`}
            onClick={() => toggleAsset(asset)}
          >
            <div className="p-3 h-full flex flex-col">
              <div className="flex-1 flex items-center justify-center text-4xl">
                {asset.url}
              </div>
              <div className="mt-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-900 truncate">
                    {asset.name}
                  </span>
                  {getTypeIcon(asset.type)}
                </div>
                <span className="text-xs text-gray-500 capitalize">
                  {asset.category}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Selected Assets */}
      {selected.length > 0 && (
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">
            Selected Assets ({selected.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {selected.map((asset) => (
              <div
                key={asset.id}
                className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
              >
                {getTypeIcon(asset.type)}
                <span>{asset.name}</span>
                <button
                  onClick={() => toggleAsset(asset)}
                  className="text-primary hover:text-primary/70"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}