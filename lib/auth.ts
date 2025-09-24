export type UserRole = "customer" | "staff" | "supervisor" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  skills?: string[]
  assignedWindow?: string
  createdAt: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  error: string | null
}

// Mock authentication - replace with real auth service
export class AuthService {
  private static instance: AuthService
  private currentUser: User | null = null

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  async signIn(email: string, password: string): Promise<User> {
    // Mock authentication logic
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock user data based on email
    const mockUsers: Record<string, User> = {
      "admin@qms.com": {
        id: "1",
        email: "admin@qms.com",
        name: "System Admin",
        role: "admin",
        createdAt: new Date(),
      },
      "supervisor@qms.com": {
        id: "2",
        email: "supervisor@qms.com",
        name: "Queue Supervisor",
        role: "supervisor",
        createdAt: new Date(),
      },
      "staff@qms.com": {
        id: "3",
        email: "staff@qms.com",
        name: "Service Staff",
        role: "staff",
        skills: ["configuration", "sales"],
        assignedWindow: "window-1",
        createdAt: new Date(),
      },
      "customer@qms.com": {
        id: "4",
        email: "customer@qms.com",
        name: "John Customer",
        role: "customer",
        createdAt: new Date(),
      },
    }

    const user = mockUsers[email]
    if (!user || password !== "password") {
      throw new Error("Invalid credentials")
    }

    this.currentUser = user
    localStorage.setItem("qms_user", JSON.stringify(user))
    return user
  }

  async signUp(email: string, password: string, name: string, role: UserRole = "customer"): Promise<User> {
    // Mock signup logic
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
      createdAt: new Date(),
    }

    this.currentUser = user
    localStorage.setItem("qms_user", JSON.stringify(user))
    return user
  }

  async signOut(): Promise<void> {
    this.currentUser = null
    localStorage.removeItem("qms_user")
  }

  getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser

    const stored = localStorage.getItem("qms_user")
    if (stored) {
      this.currentUser = JSON.parse(stored)
      return this.currentUser
    }

    return null
  }

  hasRole(requiredRole: UserRole | UserRole[]): boolean {
    const user = this.getCurrentUser()
    if (!user) return false

    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
    return roles.includes(user.role)
  }

  hasPermission(permission: string): boolean {
    const user = this.getCurrentUser()
    if (!user) return false

    // Define role-based permissions
    const permissions: Record<UserRole, string[]> = {
      customer: ["view_queue", "check_in"],
      staff: ["view_queue", "serve_customers", "update_status"],
      supervisor: ["view_queue", "manage_staff", "view_analytics", "reassign_customers"],
      admin: ["*"], // All permissions
    }

    const userPermissions = permissions[user.role]
    return userPermissions.includes("*") || userPermissions.includes(permission)
  }
}
