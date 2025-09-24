"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, MapPin, TrendingUp, AlertTriangle } from "lucide-react"
import type { QueueMetrics } from "@/lib/supervisor"

interface QueueMetricsGridProps {
  metrics: QueueMetrics[]
}

const riskColors = {
  low: "bg-green-500",
  medium: "bg-yellow-500",
  high: "bg-red-500",
}

const riskIcons = {
  low: "🟢",
  medium: "🟡",
  high: "🔴",
}

export function QueueMetricsGrid({ metrics }: QueueMetricsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.serviceType} className="relative">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-medium">{metric.serviceType}</CardTitle>
              <Badge className={`${riskColors[metric.slaBreachRisk]} text-white text-xs`}>
                {metric.slaBreachRisk.toUpperCase()}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="font-semibold text-lg">{metric.waitingCustomers}</div>
                  <div className="text-muted-foreground text-xs">Waiting</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="font-semibold text-lg">{metric.averageWaitTime}m</div>
                  <div className="text-muted-foreground text-xs">Avg Wait</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Completion Rate</span>
                <span className="font-medium">{metric.completionRate}%</span>
              </div>
              <Progress value={metric.completionRate} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{metric.activeWindows} windows</span>
              </div>
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-3 w-3" />
                <span>{metric.peakHours}</span>
              </div>
            </div>

            {metric.slaBreachRisk === "high" && (
              <div className="flex items-center space-x-2 text-xs text-red-500 bg-red-50 dark:bg-red-950/20 p-2 rounded">
                <AlertTriangle className="h-3 w-3" />
                <span>SLA breach risk</span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
