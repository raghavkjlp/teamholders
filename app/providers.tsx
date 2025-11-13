"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type UserRole = "pharmacy" | "supplier" | null

interface AuthContextType {
  userRole: UserRole
  setUserRole: (role: UserRole) => void
  isLoggedIn: boolean
  setIsLoggedIn: (logged: boolean) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <AuthContext.Provider value={{ userRole, setUserRole, isLoggedIn, setIsLoggedIn }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
