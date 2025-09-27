import React from 'react'

export function Card({ children, className = '', ...props }) {
  return (
    <div 
      className={`bg-surface rounded-lg border border-gray-200 shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}