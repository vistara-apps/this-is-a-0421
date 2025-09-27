import React from 'react'

export function Input({ 
  className = '',
  multiline = false,
  ...props 
}) {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'

  if (multiline) {
    return (
      <textarea
        className={`${baseClasses} resize-none ${className}`}
        rows={4}
        {...props}
      />
    )
  }

  return (
    <input
      className={`${baseClasses} ${className}`}
      {...props}
    />
  )
}