"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRealtimeQueue } from "@/hooks/use-realtime-queue"
import { ConnectionStatus } from "./connection-status"
import { Clock, Users, Hash } from "lucide-react"

interface LiveQueueDisplayProps {
  queueId?: string
  title?: string
}

export function LiveQueueDisplay({ queueId, title = "Queue Status" }: LiveQueueDisplayProps) {
  const { queueData, isConnected, lastUpdate } = useRealtimeQueue(queueId)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <ConnectionStatus isConnected={isConnected} lastUpdate={lastUpdate} />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-2xl font-bold">{queueData.waitingCount}</div>
              <p className="text-xs text-muted-foreground">Waiting</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-2xl font-bold">{queueData.averageWaitTime}m</div>
              <p className="text-xs text-muted-foreground">Avg Wait</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-2xl font-bold">{queueData.nextTicketNumber}</div>
              <p className="text-xs text-muted-foreground">Next</p>
            </div>
          </div>
        </div>

        {queueData.waitingCount > 15 && (
          <Badge variant="destructive" className="w-full justify-center">
            High Volume - Extended Wait Times
          </Badge>
        )}
      </CardContent>
    </Card>
  )
}
