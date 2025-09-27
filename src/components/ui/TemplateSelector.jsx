import React from 'react'
import { Check } from 'lucide-react'
import { Card } from './Card'

const templates = [
  {
    id: 'modern',
    name: 'Modern Product',
    description: 'Clean and professional for product showcases',
    preview: '🎯'
  },
  {
    id: 'social',
    name: 'Social Media',
    description: 'Optimized for Instagram and TikTok',
    preview: '📱'
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Professional business presentations',
    preview: '💼'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Artistic and dynamic animations',
    preview: '🎨'
  }
]

export function TemplateSelector({ selected, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-3">
      {templates.map((template) => (
        <Card
          key={template.id}
          className={`p-4 cursor-pointer transition-all hover:shadow-md ${
            selected?.id === template.id 
              ? 'ring-2 ring-primary border-primary' 
              : 'hover:border-gray-300'
          }`}
          onClick={() => onChange(template)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{template.preview}</div>
              <div>
                <h4 className="font-medium text-gray-900">{template.name}</h4>
                <p className="text-sm text-gray-600">{template.description}</p>
              </div>
            </div>
            {selected?.id === template.id && (
              <Check className="h-5 w-5 text-primary" />
            )}
          </div>
        </Card>
      ))}
    </div>
  )
}