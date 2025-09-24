"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { AuthService, type User, type AuthState } from "@/lib/auth"

const AuthContext = createContext<{
  user: User | null
  isLoading: boolean
  error: string | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => Promise<void>
  hasRole: (role: string | string[]) => boolean
  hasPermission: (permission: string) => boolean
} | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  })

  const authService = AuthService.getInstance()

  useEffect(() => {
    // Check for existing session
    const user = authService.getCurrentUser()
    setState((prev) => ({ ...prev, user, isLoading: false }))
  }, [])

  const signIn = async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      const user = await authService.signIn(email, password)
      setState((prev) => ({ ...prev, user, isLoading: false }))
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : "Sign in failed",
        isLoading: false,
      }))
    }
  }

  const signUp = async (email: string, password: string, name: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))
    try {
      const user = await authService.signUp(email, password, name)
      setState((prev) => ({ ...prev, user, isLoading: false }))
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : "Sign up failed",
        isLoading: false,
      }))
    }
  }

  const signOut = async () => {
    await authService.signOut()
    setState((prev) => ({ ...prev, user: null }))
  }

  const hasRole = (role: string | string[]) => {
    return authService.hasRole(role as any)
  }

  const hasPermission = (permission: string) => {
    return authService.hasPermission(permission)
  }

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        isLoading: state.isLoading,
        error: state.error,
        signIn,
        signUp,
        signOut,
        hasRole,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
