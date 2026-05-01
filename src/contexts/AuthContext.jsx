import { createContext, useContext, useEffect, useState } from 'react'
import { auth } from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(auth.getCurrentUser())
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setUser(auth.getCurrentUser())
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    const result = await auth.login(email, password)
    setUser(result.user)
    setLoading(false)
    return result
  }

  const logout = () => {
    auth.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
