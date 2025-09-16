"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

export type UserRole = "admin" | "government" | "public" | "tribal" | "ngo"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  organization?: string
  permissions: string[]
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  register: (email: string, password: string, name: string, role: UserRole, organization?: string) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      // TODO: Replace with actual auth check when database is connected
      const storedUser = localStorage.getItem("fra-user")
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
    } catch (error) {
      console.error("Auth check failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      // TODO: Replace with actual authentication when database is connected
      // Mock authentication for now
      const mockUser: User = {
        id: "1",
        email,
        name: email.split("@")[0],
        role: email.includes("admin") ? "admin" : "public",
        permissions: email.includes("admin") ? ["read", "write", "delete"] : ["read"],
      }

      localStorage.setItem("fra-user", JSON.stringify(mockUser))
      setUser(mockUser)
    } catch (error) {
      throw new Error("Login failed")
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      localStorage.removeItem("fra-user")
      setUser(null)
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const register = async (email: string, password: string, name: string, role: UserRole, organization?: string) => {
    setLoading(true)
    try {
      // TODO: Replace with actual registration when database is connected
      const mockUser: User = {
        id: Date.now().toString(),
        email,
        name,
        role,
        organization,
        permissions: role === "admin" ? ["read", "write", "delete"] : ["read"],
      }

      localStorage.setItem("fra-user", JSON.stringify(mockUser))
      setUser(mockUser)
    } catch (error) {
      throw new Error("Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return <AuthContext.Provider value={{ user, loading, login, logout, register }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
