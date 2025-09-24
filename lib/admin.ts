export interface SystemConfig {
  id: string
  name: string
  value: string | number | boolean
  type: "string" | "number" | "boolean" | "select"
  category: "queue" | "service" | "notification" | "system"
  description: string
  options?: string[]
}

export interface UserManagement {
  id: string
  name: string
  email: string
  role: "customer" | "staff" | "supervisor" | "admin"
  status: "active" | "inactive" | "suspended"
  lastLogin?: Date
  createdAt: Date
  skills?: string[]
  assignedWindow?: string
}

export interface ServiceWindow {
  id: string
  name: string
  location: string
  supportedServices: string[]
  status: "active" | "inactive" | "maintenance"
  maxCapacity: number
  currentLoad: number
}

export interface SystemMetrics {
  totalUsers: number
  activeStaff: number
  totalWindows: number
  systemUptime: string
  avgResponseTime: number
  errorRate: number
  peakConcurrentUsers: number
  storageUsed: number
}

export class AdminService {
  private static instance: AdminService
  private systemConfig: SystemConfig[] = [
    {
      id: "max_wait_time",
      name: "Maximum Wait Time (minutes)",
      value: 15,
      type: "number",
      category: "queue",
      description: "Maximum acceptable wait time before SLA breach",
    },
    {
      id: "auto_reassign",
      name: "Auto-reassign Staff",
      value: true,
      type: "boolean",
      category: "queue",
      description: "Automatically reassign staff based on queue demand",
    },
    {
      id: "notification_method",
      name: "Notification Method",
      value: "sms",
      type: "select",
      category: "notification",
      description: "Primary method for customer notifications",
      options: ["sms", "email", "app", "display"],
    },
    {
      id: "service_timeout",
      name: "Service Timeout (minutes)",
      value: 30,
      type: "number",
      category: "service",
      description: "Maximum time for a single service session",
    },
    {
      id: "enable_feedback",
      name: "Enable Customer Feedback",
      value: true,
      type: "boolean",
      category: "service",
      description: "Collect customer feedback after service completion",
    },
  ]

  private users: UserManagement[] = [
    {
      id: "1",
      name: "System Admin",
      email: "admin@qms.com",
      role: "admin",
      status: "active",
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      name: "Queue Supervisor",
      email: "supervisor@qms.com",
      role: "supervisor",
      status: "active",
      lastLogin: new Date(Date.now() - 30 * 60 * 1000),
      createdAt: new Date("2024-02-01"),
    },
    {
      id: "3",
      name: "Jane Mitchell",
      email: "jane@qms.com",
      role: "staff",
      status: "active",
      lastLogin: new Date(Date.now() - 10 * 60 * 1000),
      createdAt: new Date("2024-02-15"),
      skills: ["configuration", "technical_support"],
      assignedWindow: "Window 1",
    },
    {
      id: "4",
      name: "Tawanda Khumalo",
      email: "tawanda@qms.com",
      role: "staff",
      status: "active",
      lastLogin: new Date(Date.now() - 45 * 60 * 1000),
      createdAt: new Date("2024-03-01"),
      skills: ["sales_queries", "record_checkin"],
      assignedWindow: "Window 2",
    },
  ]

  private serviceWindows: ServiceWindow[] = [
    {
      id: "window-1",
      name: "Window 1",
      location: "Ground Floor - Left",
      supportedServices: ["configuration", "technical_support"],
      status: "active",
      maxCapacity: 50,
      currentLoad: 32,
    },
    {
      id: "window-2",
      name: "Window 2",
      location: "Ground Floor - Center",
      supportedServices: ["record_checkin"],
      status: "active",
      maxCapacity: 40,
      currentLoad: 18,
    },
    {
      id: "window-3",
      name: "Window 3",
      location: "Ground Floor - Right",
      supportedServices: ["sales_queries"],
      status: "maintenance",
      maxCapacity: 45,
      currentLoad: 0,
    },
  ]

  static getInstance(): AdminService {
    if (!AdminService.instance) {
      AdminService.instance = new AdminService()
    }
    return AdminService.instance
  }

  getSystemConfig(): SystemConfig[] {
    return this.systemConfig
  }

  updateSystemConfig(id: string, value: string | number | boolean): void {
    const config = this.systemConfig.find((c) => c.id === id)
    if (config) {
      config.value = value
    }
  }

  getUsers(): UserManagement[] {
    return this.users
  }

  createUser(userData: Omit<UserManagement, "id" | "createdAt">): UserManagement {
    const newUser: UserManagement = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
    }
    this.users.push(newUser)
    return newUser
  }

  updateUser(id: string, updates: Partial<UserManagement>): void {
    const userIndex = this.users.findIndex((u) => u.id === id)
    if (userIndex !== -1) {
      this.users[userIndex] = { ...this.users[userIndex], ...updates }
    }
  }

  deleteUser(id: string): void {
    this.users = this.users.filter((u) => u.id !== id)
  }

  getServiceWindows(): ServiceWindow[] {
    return this.serviceWindows
  }

  updateServiceWindow(id: string, updates: Partial<ServiceWindow>): void {
    const windowIndex = this.serviceWindows.findIndex((w) => w.id === id)
    if (windowIndex !== -1) {
      this.serviceWindows[windowIndex] = { ...this.serviceWindows[windowIndex], ...updates }
    }
  }

  getSystemMetrics(): SystemMetrics {
    return {
      totalUsers: this.users.length,
      activeStaff: this.users.filter((u) => u.role === "staff" && u.status === "active").length,
      totalWindows: this.serviceWindows.length,
      systemUptime: "99.8%",
      avgResponseTime: 245,
      errorRate: 0.02,
      peakConcurrentUsers: 156,
      storageUsed: 2.4,
    }
  }

  exportData(type: "users" | "config" | "windows"): string {
    switch (type) {
      case "users":
        return JSON.stringify(this.users, null, 2)
      case "config":
        return JSON.stringify(this.systemConfig, null, 2)
      case "windows":
        return JSON.stringify(this.serviceWindows, null, 2)
      default:
        return ""
    }
  }
}
