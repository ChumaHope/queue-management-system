"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User } from "lucide-react"
import type { CustomerInService } from "@/lib/staff"

interface QueueOverviewProps {
  queue: CustomerInService[]
  windowName: string
}

const priorityColors = {
  normal: "bg-blue-500",
  priority: "bg-yellow-500",
  vip: "bg-purple-500",
}

export function QueueOverview({ queue, windowName }: QueueOverviewProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Queue for {windowName}</CardTitle>
        <p className="text-sm text-muted-foreground">{queue.length} customers waiting</p>
      </CardHeader>
      <CardContent>
        {queue.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <User className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No customers in queue</p>
          </div>
        ) : (
          <div className="space-y-3">
            {queue.map((customer, index) => (
              <div key={customer.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium">{customer.customerName}</div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {customer.serviceType.replace("_", " ")}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    className={`${priorityColors[customer.priorityLevel as keyof typeof priorityColors]} text-white text-xs`}
                  >
                    {customer.priorityLevel}
                  </Badge>
                  <div className="text-sm text-muted-foreground">{customer.waitTime}min</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
