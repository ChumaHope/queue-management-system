"use client"

import { useState, useEffect, useCallback } from "react"
import { WebSocketService, type QueueEvent } from "@/lib/websocket"

export function useRealtimeStaff() {
  const [staffUpdates, setStaffUpdates] = useState<any[]>([])
  const [isConnected, setIsConnected] = useState(false)

  const wsService = WebSocketService.getInstance()

  const handleStaffUpdate = useCallback((event: QueueEvent) => {
    if (event.type === "staff_status_change") {
      setStaffUpdates((prev) => [
        {
          ...event.data,
          timestamp: event.timestamp,
          id: `${event.data.staffId}_${event.timestamp}`,
        },
        ...prev.slice(0, 9), // Keep last 10 updates
      ])
    }
  }, [])

  const handleNewCustomer = useCallback((event: QueueEvent) => {
    if (event.type === "new_customer") {
      // You can handle new customer notifications here
      console.log("[v0] New customer:", event.data)
    }
  }, [])

  useEffect(() => {
    setIsConnected(true)
    const unsubscribeStaff = wsService.subscribe("staff_status_change", handleStaffUpdate)
    const unsubscribeCustomer = wsService.subscribe("new_customer", handleNewCustomer)

    return () => {
      unsubscribeStaff()
      unsubscribeCustomer()
      setIsConnected(false)
    }
  }, [handleStaffUpdate, handleNewCustomer, wsService])

  return {
    staffUpdates,
    isConnected,
  }
}
