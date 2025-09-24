"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Award, Users } from "lucide-react"
import type { StaffMember, StaffStatus } from "@/lib/staff"

interface StaffStatusCardProps {
  staff: StaffMember
  onStatusChange: (status: StaffStatus) => void
}

const statusConfig = {
  available: { label: "Available", color: "bg-green-500", variant: "default" as const },
  busy: { label: "Busy", color: "bg-red-500", variant: "destructive" as const },
  break: { label: "On Break", color: "bg-yellow-500", variant: "secondary" as const },
  offline: { label: "Offline", color: "bg-gray-500", variant: "outline" as const },
}

export function StaffStatusCard({ staff, onStatusChange }: StaffStatusCardProps) {
  const currentStatus = statusConfig[staff.status]

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{staff.name}</CardTitle>
          <Badge className={`${currentStatus.color} text-white`}>{currentStatus.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{staff.assignedWindow}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="h-4 w-4 text-muted-foreground" />
            <span>{staff.efficiencyScore}% efficiency</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{staff.totalCustomersServed} served</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{staff.averageServiceTime}min avg</span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Skills:</p>
          <div className="flex flex-wrap gap-1">
            {staff.skills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-xs">
                {skill.replace("_", " ")}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            size="sm"
            variant={staff.status === "available" ? "default" : "outline"}
            onClick={() => onStatusChange("available")}
            disabled={staff.status === "busy"}
          >
            Available
          </Button>
          <Button
            size="sm"
            variant={staff.status === "break" ? "secondary" : "outline"}
            onClick={() => onStatusChange("break")}
            disabled={staff.status === "busy"}
          >
            Break
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
