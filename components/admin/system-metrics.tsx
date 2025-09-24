"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Users, Server, Clock, Download, Database } from "lucide-react"
import type { SystemMetrics } from "@/lib/admin"

interface SystemMetricsProps {
  metrics: SystemMetrics
  onExportData: (type: "users" | "config" | "windows") => void
}

export function SystemMetricsPanel({ metrics, onExportData }: SystemMetricsProps) {
  const handleExport = (type: "users" | "config" | "windows") => {
    onExportData(type)
  }

  return (
    <div className="space-y-6">
      {/* System Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="h-6 w-6 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{metrics.totalUsers}</div>
            <div className="text-xs text-muted-foreground">Total Users</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Server className="h-6 w-6 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">{metrics.activeStaff}</div>
            <div className="text-xs text-muted-foreground">Active Staff</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Database className="h-6 w-6 mx-auto mb-2 text-purple-500" />
            <div className="text-2xl font-bold">{metrics.totalWindows}</div>
            <div className="text-xs text-muted-foreground">Service Windows</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Clock className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
            <div className="text-2xl font-bold">{metrics.systemUptime}</div>
            <div className="text-xs text-muted-foreground">System Uptime</div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>System Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Average Response Time</span>
                <span className="text-sm text-muted-foreground">{metrics.avgResponseTime}ms</span>
              </div>
              <Progress value={(500 - metrics.avgResponseTime) / 5} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Error Rate</span>
                <span className="text-sm text-muted-foreground">{(metrics.errorRate * 100).toFixed(2)}%</span>
              </div>
              <Progress value={100 - metrics.errorRate * 100} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Peak Concurrent Users</span>
                <span className="text-sm text-muted-foreground">{metrics.peakConcurrentUsers}</span>
              </div>
              <Progress value={(metrics.peakConcurrentUsers / 200) * 100} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Storage Used</span>
                <span className="text-sm text-muted-foreground">{metrics.storageUsed} GB</span>
              </div>
              <Progress value={(metrics.storageUsed / 10) * 100} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Export */}
      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" onClick={() => handleExport("users")} className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Users</span>
            </Button>
            <Button variant="outline" onClick={() => handleExport("config")} className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Config</span>
            </Button>
            <Button variant="outline" onClick={() => handleExport("windows")} className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Windows</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
