"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, Hash, Calendar } from "lucide-react"
import type { QueueEntry } from "@/lib/queue"

interface QueueTicketProps {
  queueEntry: QueueEntry
  onNewService?: () => void
}

const serviceLabels = {
  configuration: "Configuration Services",
  record_checkin: "Record Check-in",
  sales_queries: "Sales Queries",
  technical_support: "Technical Support",
}

const statusColors = {
  waiting: "bg-blue-500",
  called: "bg-yellow-500",
  serving: "bg-green-500",
  completed: "bg-gray-500",
  no_show: "bg-red-500",
}

export function QueueTicket({ queueEntry, onNewService }: QueueTicketProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const getStatusMessage = () => {
    switch (queueEntry.status) {
      case "waiting":
        return "Please wait for your number to be called"
      case "called":
        return `Please proceed to ${queueEntry.assignedWindow}`
      case "serving":
        return "Currently being served"
      case "completed":
        return "Service completed"
      case "no_show":
        return "Missed call - please check in again"
      default:
        return "Status unknown"
    }
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <Card className="text-center">
        <CardHeader className="pb-4">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="text-2xl font-bold">#{queueEntry.queuePosition}</span>
          </div>
          <CardTitle className="text-xl">Your Queue Number</CardTitle>
          <Badge className={`${statusColors[queueEntry.status]} text-white`}>
            {queueEntry.status.replace("_", " ").toUpperCase()}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <p className="text-muted-foreground mb-2">{getStatusMessage()}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Hash className="h-4 w-4 text-muted-foreground" />
                <span>Service</span>
              </div>
              <span className="font-medium">{serviceLabels[queueEntry.serviceType]}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Est. Wait</span>
              </div>
              <span className="font-medium">{queueEntry.estimatedWaitTime} minutes</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Check-in</span>
              </div>
              <span className="font-medium">{formatTime(queueEntry.checkInTime)}</span>
            </div>

            {queueEntry.assignedWindow && (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>Window</span>
                </div>
                <span className="font-medium">{queueEntry.assignedWindow}</span>
              </div>
            )}
          </div>

          {queueEntry.status === "completed" && onNewService && (
            <Button onClick={onNewService} className="w-full mt-4">
              Need Another Service?
            </Button>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">Keep this number visible</p>
            <p>You will be called when it's your turn</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
