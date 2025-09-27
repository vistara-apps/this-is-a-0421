import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    userId: 'user_1',
    email: 'demo@videospark.com',
    subscriptionTier: 'Pro',
    brandingSettings: {
      logo: null,
      primaryColor: '#3B82F6',
      secondaryColor: '#F59E0B',
      fontFamily: 'Inter'
    }
  })

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}