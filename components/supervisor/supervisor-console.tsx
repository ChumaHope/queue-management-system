"use client"

import { useState, useEffect } from "react"
import { QueueMetricsGrid } from "./queue-metrics-grid"
import { StaffPerformanceTable } from "./staff-performance-table"
import { AlertsPanel } from "./alerts-panel"
import { ReassignmentSuggestions } from "./reassignment-suggestions"
import { SupervisorService } from "@/lib/supervisor"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { RefreshCw, Calendar, Users, Clock, Star, TrendingDown } from "lucide-react"

export function SupervisorConsole() {
  const [metrics, setMetrics] = useState<any[]>([])
  const [staff, setStaff] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [todayStats, setTodayStats] = useState<any>({})
  const [isRefreshing, setIsRefreshing] = useState(false)

  const supervisorService = SupervisorService.getInstance()

  useEffect(() => {
    loadData()
    // Set up auto-refresh every 30 seconds
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadData = async () => {
    const queueMetrics = supervisorService.getQueueMetrics()
    const staffPerformance = supervisorService.getStaffPerformance()
    const systemAlerts = supervisorService.getAlerts()
    const reassignmentSuggestions = supervisorService.getReassignmentSuggestions()
    const stats = supervisorService.getTodayStats()

    setMetrics(queueMetrics)
    setStaff(staffPerformance)
    setAlerts(systemAlerts)
    setSuggestions(reassignmentSuggestions)
    setTodayStats(stats)
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await loadData()
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const handleResolveAlert = (alertId: string) => {
    supervisorService.resolveAlert(alertId)
    loadData()
  }

  const handleReassignStaff = (staffId: string) => {
    // In a real app, this would open a reassignment modal
    console.log("Reassigning staff:", staffId)
  }

  const handleApplySuggestion = (staffId: string, newWindow: string) => {
    supervisorService.reassignStaff(staffId, newWindow)
    loadData()
  }

  const activeAlerts = alerts.filter((alert) => !alert.resolved)

  return (
    <div className="space-y-6">
      {/* Header with refresh and stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Supervisor Console</h2>
          <p className="text-muted-foreground">Real-time queue monitoring and staff management</p>
        </div>
        <div className="flex items-center space-x-4">
          {activeAlerts.length > 0 && (
            <Badge variant="destructive" className="animate-pulse">
              {activeAlerts.length} Active Alert{activeAlerts.length !== 1 ? "s" : ""}
            </Badge>
          )}
          <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Today's Overview */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{todayStats.totalCustomers}</div>
            <div className="text-xs text-muted-foreground">Total Customers</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">{todayStats.averageWaitTime}m</div>
            <div className="text-xs text-muted-foreground">Avg Wait Time</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
            <div className="text-2xl font-bold">{todayStats.customerSatisfaction}/5</div>
            <div className="text-xs text-muted-foreground">Satisfaction</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Calendar className="h-6 w-6 mx-auto mb-2 text-purple-500" />
            <div className="text-2xl font-bold">{todayStats.slaCompliance}%</div>
            <div className="text-xs text-muted-foreground">SLA Compliance</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <TrendingDown className="h-6 w-6 mx-auto mb-2 text-red-500" />
            <div className="text-2xl font-bold">{todayStats.noShowRate}%</div>
            <div className="text-xs text-muted-foreground">No-show Rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-bold">{todayStats.peakHour}</div>
            <div className="text-xs text-muted-foreground">Peak Hour</div>
          </CardContent>
        </Card>
      </div>

      {/* Queue Metrics */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Live Queue Overview</h3>
        <QueueMetricsGrid metrics={metrics} />
      </div>

      {/* Staff Performance */}
      <StaffPerformanceTable staff={staff} onReassign={handleReassignStaff} />

      {/* Alerts and Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AlertsPanel alerts={alerts} onResolveAlert={handleResolveAlert} />
        <ReassignmentSuggestions suggestions={suggestions} onApplySuggestion={handleApplySuggestion} />
      </div>
    </div>
  )
}
