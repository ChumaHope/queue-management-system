"use client"

import { Badge } from "@/components/ui/badge"
import { Wifi, WifiOff } from "lucide-react"

interface ConnectionStatusProps {
  isConnected: boolean
  lastUpdate?: Date
}

export function ConnectionStatus({ isConnected, lastUpdate }: ConnectionStatusProps) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Badge variant={isConnected ? "default" : "destructive"} className="gap-1">
        {isConnected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
        {isConnected ? "Live" : "Disconnected"}
      </Badge>
      {lastUpdate && <span className="text-muted-foreground">Updated {lastUpdate.toLocaleTimeString()}</span>}
    </div>
  )
}
