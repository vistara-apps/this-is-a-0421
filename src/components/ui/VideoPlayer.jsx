import React, { useRef } from 'react'
import { Play, Pause, Volume2 } from 'lucide-react'
import { Button } from './Button'

export function VideoPlayer({ src }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = React.useState(false)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
      {/* Video placeholder since we don't have actual video files */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="text-6xl mb-4">🎬</div>
          <p className="text-lg font-medium mb-2">Generated Video Preview</p>
          <p className="text-sm opacity-75">Your AI-generated video will appear here</p>
        </div>
      </div>
      
      {/* Controls overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black bg-opacity-30">
        <Button
          variant="ghost"
          size="lg"
          onClick={togglePlay}
          className="bg-white bg-opacity-20 text-white hover:bg-opacity-30"
        >
          {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
        </Button>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={togglePlay}
              className="text-white hover:bg-white hover:bg-opacity-20"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Volume2 className="h-4 w-4" />
          </div>
          <div className="text-sm">0:30</div>
        </div>
      </div>
    </div>
  )
}