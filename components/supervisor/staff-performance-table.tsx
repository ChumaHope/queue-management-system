"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { User, Award } from "lucide-react"
import type { StaffPerformance } from "@/lib/supervisor"

interface StaffPerformanceTableProps {
  staff: StaffPerformance[]
  onReassign?: (staffId: string) => void
}

const statusConfig = {
  available: { label: "Available", color: "bg-green-500", variant: "default" as const },
  busy: { label: "Busy", color: "bg-red-500", variant: "destructive" as const },
  break: { label: "On Break", color: "bg-yellow-500", variant: "secondary" as const },
  offline: { label: "Offline", color: "bg-gray-500", variant: "outline" as const },
}

export function StaffPerformanceTable({ staff, onReassign }: StaffPerformanceTableProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const formatServiceTime = (startTime: Date) => {
    const minutes = Math.floor((Date.now() - startTime.getTime()) / (1000 * 60))
    return `${minutes}m`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <User className="h-5 w-5" />
          <span>Staff Performance</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {staff.map((member) => {
            const statusInfo = statusConfig[member.status]
            return (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">{member.assignedWindow}</div>
                    {member.currentCustomer && member.serviceStartTime && (
                      <div className="text-xs text-blue-600 dark:text-blue-400">
                        Serving {member.currentCustomer} ({formatServiceTime(member.serviceStartTime)})
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-sm font-semibold">{member.customersServed}</div>
                    <div className="text-xs text-muted-foreground">Served</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-semibold">{member.averageServiceTime}m</div>
                    <div className="text-xs text-muted-foreground">Avg Time</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center space-x-1">
                      <Award className="h-3 w-3 text-yellow-500" />
                      <span className="text-sm font-semibold">{member.efficiencyScore}%</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Efficiency</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${statusInfo.color} text-white`}>{statusInfo.label}</Badge>
                    <Button variant="outline" size="sm" onClick={() => onReassign?.(member.id)}>
                      Reassign
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
