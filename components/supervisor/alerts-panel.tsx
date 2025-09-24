"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, CheckCircle } from "lucide-react"
import type { Alert } from "@/lib/supervisor"

interface AlertsPanelProps {
  alerts: Alert[]
  onResolveAlert?: (alertId: string) => void
}

const severityConfig = {
  low: { color: "bg-blue-500", icon: "ℹ️" },
  medium: { color: "bg-yellow-500", icon: "⚠️" },
  high: { color: "bg-orange-500", icon: "🚨" },
  critical: { color: "bg-red-500", icon: "🔥" },
}

const typeLabels = {
  sla_breach: "SLA Breach",
  staff_shortage: "Staff Shortage",
  system_issue: "System Issue",
  customer_complaint: "Customer Complaint",
}

export function AlertsPanel({ alerts, onResolveAlert }: AlertsPanelProps) {
  const [filter, setFilter] = useState<"all" | "active" | "resolved">("active")

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "active") return !alert.resolved
    if (filter === "resolved") return alert.resolved
    return true
  })

  const formatTime = (date: Date) => {
    const now = new Date()
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffMinutes < 60) return `${diffMinutes}m ago`
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`
    return `${Math.floor(diffMinutes / 1440)}d ago`
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5" />
            <span>System Alerts</span>
          </CardTitle>
          <div className="flex space-x-2">
            <Button variant={filter === "active" ? "default" : "outline"} size="sm" onClick={() => setFilter("active")}>
              Active ({alerts.filter((a) => !a.resolved).length})
            </Button>
            <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
              All
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredAlerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No {filter === "active" ? "active" : ""} alerts</p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const severityInfo = severityConfig[alert.severity]
              return (
                <div key={alert.id} className={`p-3 border rounded-lg ${alert.resolved ? "opacity-60" : ""}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <span className="text-lg">{severityInfo.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge className={`${severityInfo.color} text-white text-xs`}>
                            {alert.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {typeLabels[alert.type]}
                          </Badge>
                          {alert.resolved && (
                            <Badge variant="outline" className="text-xs text-green-600">
                              Resolved
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm font-medium mb-1">{alert.message}</p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>{formatTime(alert.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                    {!alert.resolved && (
                      <Button variant="outline" size="sm" onClick={() => onResolveAlert?.(alert.id)}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
