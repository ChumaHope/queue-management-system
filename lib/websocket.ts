export type QueueEvent = {
  type: "queue_update" | "customer_called" | "staff_status_change" | "new_customer" | "service_complete"
  data: any
  timestamp: number
}

export class WebSocketService {
  private static instance: WebSocketService
  private ws: WebSocket | null = null
  private listeners: Map<string, ((event: QueueEvent) => void)[]> = new Map()
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 1000

  private constructor() {}

  static getInstance(): WebSocketService {
    if (!WebSocketService.instance) {
      WebSocketService.instance = new WebSocketService()
    }
    return WebSocketService.instance
  }

  connect(userId: string, userRole: string) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return
    }

    // In a real implementation, this would connect to your WebSocket server
    // For demo purposes, we'll simulate WebSocket behavior
    this.simulateWebSocket(userId, userRole)
  }

  private simulateWebSocket(userId: string, userRole: string) {
    // Simulate WebSocket connection
    console.log(`[v0] Simulating WebSocket connection for ${userRole} user: ${userId}`)

    // Simulate periodic updates
    setInterval(() => {
      this.simulateQueueUpdate()
    }, 5000)

    setInterval(() => {
      this.simulateStaffStatusChange()
    }, 8000)

    setInterval(() => {
      this.simulateNewCustomer()
    }, 12000)
  }

  private simulateQueueUpdate() {
    const event: QueueEvent = {
      type: "queue_update",
      data: {
        queueId: "general",
        waitingCount: Math.floor(Math.random() * 20) + 1,
        averageWaitTime: Math.floor(Math.random() * 30) + 5,
        nextTicketNumber: `A${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`,
      },
      timestamp: Date.now(),
    }
    this.notifyListeners("queue_update", event)
  }

  private simulateStaffStatusChange() {
    const statuses = ["available", "busy", "break"]
    const event: QueueEvent = {
      type: "staff_status_change",
      data: {
        staffId: `staff_${Math.floor(Math.random() * 5) + 1}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        windowNumber: Math.floor(Math.random() * 8) + 1,
      },
      timestamp: Date.now(),
    }
    this.notifyListeners("staff_status_change", event)
  }

  private simulateNewCustomer() {
    const services = ["account_opening", "loan_inquiry", "general_banking", "investment"]
    const event: QueueEvent = {
      type: "new_customer",
      data: {
        ticketNumber: `A${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`,
        serviceType: services[Math.floor(Math.random() * services.length)],
        priority: Math.random() > 0.8 ? "high" : "normal",
        estimatedWaitTime: Math.floor(Math.random() * 25) + 5,
      },
      timestamp: Date.now(),
    }
    this.notifyListeners("new_customer", event)
  }

  subscribe(eventType: string, callback: (event: QueueEvent) => void) {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, [])
    }
    this.listeners.get(eventType)!.push(callback)

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(eventType)
      if (callbacks) {
        const index = callbacks.indexOf(callback)
        if (index > -1) {
          callbacks.splice(index, 1)
        }
      }
    }
  }

  private notifyListeners(eventType: string, event: QueueEvent) {
    const callbacks = this.listeners.get(eventType)
    if (callbacks) {
      callbacks.forEach((callback) => callback(event))
    }
  }

  sendMessage(message: any) {
    // In a real implementation, this would send to WebSocket server
    console.log("[v0] Sending WebSocket message:", message)
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
    this.listeners.clear()
  }
}
