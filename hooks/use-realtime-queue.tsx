"use client"

import { useState, useEffect, useCallback } from "react"
import { WebSocketService, type QueueEvent } from "@/lib/websocket"

export function useRealtimeQueue(queueId?: string) {
  const [queueData, setQueueData] = useState<any>({
    waitingCount: 0,
    averageWaitTime: 0,
    nextTicketNumber: "A001",
    lastUpdate: Date.now(),
  })
  const [isConnected, setIsConnected] = useState(false)

  const wsService = WebSocketService.getInstance()

  const handleQueueUpdate = useCallback(
    (event: QueueEvent) => {
      if (event.type === "queue_update") {
        if (!queueId || event.data.queueId === queueId) {
          setQueueData((prev) => ({
            ...prev,
            ...event.data,
            lastUpdate: event.timestamp,
          }))
        }
      }
    },
    [queueId],
  )

  useEffect(() => {
    setIsConnected(true)
    const unsubscribe = wsService.subscribe("queue_update", handleQueueUpdate)

    return () => {
      unsubscribe()
      setIsConnected(false)
    }
  }, [handleQueueUpdate, wsService])

  return {
    queueData,
    isConnected,
    lastUpdate: new Date(queueData.lastUpdate),
  }
}
