import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function storedUser() {
  try {
    return localStorage.getItem('token') && JSON.parse(localStorage.getItem('user'))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storedUser)

  const login = (token, profile) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(profile))
    setUser(profile)
  }

  const logout = () => {
    localStorage.clear()
    setUser(null)
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)