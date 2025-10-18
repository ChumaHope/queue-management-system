"use client"

import { useState, useEffect } from "react"
import { AdminService } from "@/lib/admin"
import { SystemConfig } from "./system-config"
import { UserManagement } from "./user-management"
import { ServiceWindows } from "./service-windows"
import { SystemMetrics } from "./system-metrics"
import { AnalyticsDashboard } from "@/components/analytics/analytics-dashboard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw } from "lucide-react"

export function AdminPanel() {
  const [systemConfig, setSystemConfig] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [serviceWindows, setServiceWindows] = useState<any[]>([])
  const [SystemMetrics, setSystemMetrics] = useState<any>({})
  const [isLoading, setIsLoading] = useState(false)

  const adminService = AdminService.getInstance()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsLoading(true)
    try {
      setSystemConfig(adminService.getSystemConfig())
      setUsers(adminService.getUsers())
      setServiceWindows(adminService.getServiceWindows())
      setSystemMetrics(adminService.getSystemMetrics())
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateConfig = (id: string, value: string | number | boolean) => {
    adminService.updateSystemConfig(id, value)
    loadData()
  }

  const handleCreateUser = (userData: any) => {
    adminService.createUser(userData)
    loadData()
  }

  const handleUpdateUser = (id: string, updates: any) => {
    adminService.updateUser(id, updates)
    loadData()
  }

  const handleDeleteUser = (id: string) => {
    adminService.deleteUser(id)
    loadData()
  }

  const handleUpdateWindow = (id: string, updates: any) => {
    adminService.updateServiceWindow(id, updates)
    loadData()
  }

  const handleExportData = (type: "users" | "config" | "windows") => {
    const data = adminService.exportData(type)
    const blob = new Blob([data], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `qms-${type}-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground">Manage system configuration and users</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={loadData} disabled={isLoading} className="gap-2 bg-transparent">
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button variant="outline" onClick={() => handleExportData("config")} className="gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="config">System Config</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="windows">Service Windows</TabsTrigger>
          <TabsTrigger value="metrics">System Metrics</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{users.length}</div>
                <p className="text-xs text-muted-foreground">Active system users</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Service Windows</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{serviceWindows.length}</div>
                <p className="text-xs text-muted-foreground">Configured windows</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.uptime || "99.9%"}</div>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.activeSessions || 24}</div>
                <p className="text-xs text-muted-foreground">Current active users</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="config">
          <SystemConfig config={systemConfig} onUpdateConfig={handleUpdateConfig} />
        </TabsContent>

        <TabsContent value="users">
          <UserManagement
            users={users}
            onCreateUser={handleCreateUser}
            onUpdateUser={handleUpdateUser}
            onDeleteUser={handleDeleteUser}
          />
        </TabsContent>

        <TabsContent value="windows">
          <ServiceWindows windows={serviceWindows} onUpdateWindow={handleUpdateWindow} />
        </TabsContent>

        <TabsContent value="metrics">
          <SystemMetrics metrics={systemMetrics} />
        </TabsContent>

        <TabsContent value="analytics">
          <AnalyticsDashboard />
        </TabsContent>
      </Tabs>
    </div>
  )
}
