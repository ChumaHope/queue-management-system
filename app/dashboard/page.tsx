"use client"

import { useAuth } from "@/hooks/use-auth"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { CheckInKiosk } from "@/components/customer/check-in-kiosk"
import { StaffDashboard } from "@/components/staff/staff-dashboard"
import { SupervisorConsole } from "@/components/supervisor/supervisor-console"
import { AdminPanel } from "@/components/admin/admin-panel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LogOut, User } from "lucide-react"
import { WebSocketService } from "@/lib/websocket"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user, signOut } = useAuth()

  useEffect(() => {
    if (user) {
      const wsService = WebSocketService.getInstance()
      wsService.connect(user.id, user.role)
    }
  }, [user])

  const handleSignOut = async () => {
    const wsService = WebSocketService.getInstance()
    wsService.disconnect()
    await signOut()
  }

  const getDashboardContent = () => {
    switch (user?.role) {
      case "customer":
        return <CheckInKiosk />
      case "staff":
        return <StaffDashboard />
      case "supervisor":
        return <SupervisorConsole />
      case "admin":
        return <AdminPanel />
      default:
        return (
          <Card>
            <CardHeader>
              <CardTitle>Welcome</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Please contact support for access.</p>
            </CardContent>
          </Card>
        )
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold">Queue Management System</h1>
              <span className="text-sm text-muted-foreground capitalize">{user?.role} Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <User className="h-4 w-4" />
                <span>{user?.name}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">{getDashboardContent()}</main>
      </div>
    </ProtectedRoute>
  )
}
