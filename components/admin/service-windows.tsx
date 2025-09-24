"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Settings, Activity } from "lucide-react"
import type { ServiceWindow } from "@/lib/admin"

interface ServiceWindowsProps {
  windows: ServiceWindow[]
  onUpdateWindow: (id: string, updates: Partial<ServiceWindow>) => void
}

const statusColors = {
  active: "bg-green-500",
  inactive: "bg-gray-500",
  maintenance: "bg-yellow-500",
}

export function ServiceWindowsPanel({ windows, onUpdateWindow }: ServiceWindowsProps) {
  const getLoadPercentage = (current: number, max: number) => {
    return Math.round((current / max) * 100)
  }

  const getLoadColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-500"
    if (percentage >= 70) return "text-yellow-500"
    return "text-green-500"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="h-5 w-5" />
          <span>Service Windows</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {windows.map((window) => {
            const loadPercentage = getLoadPercentage(window.currentLoad, window.maxCapacity)
            return (
              <Card key={window.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{window.name}</h3>
                      <p className="text-sm text-muted-foreground">{window.location}</p>
                    </div>
                    <Badge className={`${statusColors[window.status]} text-white`}>{window.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Current Load</span>
                      <span className={getLoadColor(loadPercentage)}>
                        {window.currentLoad}/{window.maxCapacity} ({loadPercentage}%)
                      </span>
                    </div>
                    <Progress value={loadPercentage} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Supported Services:</p>
                    <div className="flex flex-wrap gap-1">
                      {window.supportedServices.map((service) => (
                        <Badge key={service} variant="outline" className="text-xs">
                          {service.replace("_", " ")}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Status:</p>
                    <Select
                      value={window.status}
                      onValueChange={(value: any) => onUpdateWindow(window.id, { status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Settings className="h-3 w-3 mr-1" />
                      Configure
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Activity className="h-3 w-3 mr-1" />
                      Monitor
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
