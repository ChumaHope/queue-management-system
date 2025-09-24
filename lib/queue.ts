export type ServiceType = "configuration" | "record_checkin" | "sales_queries" | "technical_support"
export type PriorityLevel = "normal" | "priority" | "vip"
export type QueueStatus = "waiting" | "called" | "serving" | "completed" | "no_show"

export interface QueueEntry {
  id: string
  customerId: string
  customerName: string
  serviceType: ServiceType
  priorityLevel: PriorityLevel
  checkInTime: Date
  estimatedWaitTime: number
  queuePosition: number
  status: QueueStatus
  assignedWindow?: string
  calledTime?: Date
  serviceStartTime?: Date
  serviceEndTime?: Date
}

export interface ServiceWindow {
  id: string
  name: string
  location: string
  supportedServices: ServiceType[]
  currentStaffId?: string
  status: "available" | "busy" | "offline"
  currentCustomerId?: string
}

export interface QueueStats {
  serviceType: ServiceType
  waitingCustomers: number
  averageWaitTime: number
  activeWindows: number
  slaBreachRisk: "low" | "medium" | "high"
}

// Mock queue service
export class QueueService {
  private static instance: QueueService
  private queueEntries: QueueEntry[] = []
  private serviceWindows: ServiceWindow[] = [
    {
      id: "window-1",
      name: "Window 1",
      location: "Ground Floor - Left",
      supportedServices: ["configuration", "technical_support"],
      status: "available",
    },
    {
      id: "window-2",
      name: "Window 2",
      location: "Ground Floor - Center",
      supportedServices: ["record_checkin"],
      status: "available",
    },
    {
      id: "window-3",
      name: "Window 3",
      location: "Ground Floor - Right",
      supportedServices: ["sales_queries"],
      status: "available",
    },
    {
      id: "window-4",
      name: "Window 4",
      location: "First Floor - Left",
      supportedServices: ["configuration", "sales_queries"],
      status: "available",
    },
  ]

  static getInstance(): QueueService {
    if (!QueueService.instance) {
      QueueService.instance = new QueueService()
    }
    return QueueService.instance
  }

  async checkIn(
    customerId: string,
    customerName: string,
    serviceType: ServiceType,
    priorityLevel: PriorityLevel = "normal",
  ): Promise<QueueEntry> {
    const queueEntry: QueueEntry = {
      id: Math.random().toString(36).substr(2, 9),
      customerId,
      customerName,
      serviceType,
      priorityLevel,
      checkInTime: new Date(),
      estimatedWaitTime: this.calculateEstimatedWaitTime(serviceType),
      queuePosition: this.calculateQueuePosition(serviceType, priorityLevel),
      status: "waiting",
    }

    this.queueEntries.push(queueEntry)
    return queueEntry
  }

  getQueueStats(): QueueStats[] {
    const serviceTypes: ServiceType[] = ["configuration", "record_checkin", "sales_queries", "technical_support"]

    return serviceTypes.map((serviceType) => {
      const waitingCustomers = this.queueEntries.filter(
        (entry) => entry.serviceType === serviceType && entry.status === "waiting",
      ).length

      const activeWindows = this.serviceWindows.filter(
        (window) => window.supportedServices.includes(serviceType) && window.status === "available",
      ).length

      const averageWaitTime = this.calculateAverageWaitTime(serviceType)
      const slaBreachRisk = this.calculateSLABreachRisk(waitingCustomers, averageWaitTime)

      return {
        serviceType,
        waitingCustomers,
        averageWaitTime,
        activeWindows,
        slaBreachRisk,
      }
    })
  }

  getCustomerQueue(customerId: string): QueueEntry | null {
    return this.queueEntries.find((entry) => entry.customerId === customerId && entry.status !== "completed") || null
  }

  private calculateEstimatedWaitTime(serviceType: ServiceType): number {
    const baseWaitTimes = {
      configuration: 8,
      record_checkin: 3,
      sales_queries: 5,
      technical_support: 12,
    }

    const waitingCount = this.queueEntries.filter(
      (entry) => entry.serviceType === serviceType && entry.status === "waiting",
    ).length

    return baseWaitTimes[serviceType] + waitingCount * 2
  }

  private calculateQueuePosition(serviceType: ServiceType, priorityLevel: PriorityLevel): number {
    const sameServiceQueue = this.queueEntries.filter(
      (entry) => entry.serviceType === serviceType && entry.status === "waiting",
    )

    if (priorityLevel === "vip") return 1
    if (priorityLevel === "priority") {
      const vipCount = sameServiceQueue.filter((entry) => entry.priorityLevel === "vip").length
      return vipCount + 1
    }

    return sameServiceQueue.length + 1
  }

  private calculateAverageWaitTime(serviceType: ServiceType): number {
    const recentEntries = this.queueEntries
      .filter((entry) => entry.serviceType === serviceType && entry.serviceEndTime)
      .slice(-10)

    if (recentEntries.length === 0) return 5

    const totalWaitTime = recentEntries.reduce((sum, entry) => {
      if (entry.serviceStartTime) {
        return sum + (entry.serviceStartTime.getTime() - entry.checkInTime.getTime()) / (1000 * 60)
      }
      return sum
    }, 0)

    return Math.round(totalWaitTime / recentEntries.length)
  }

  private calculateSLABreachRisk(waitingCustomers: number, averageWaitTime: number): "low" | "medium" | "high" {
    if (waitingCustomers > 15 || averageWaitTime > 15) return "high"
    if (waitingCustomers > 8 || averageWaitTime > 8) return "medium"
    return "low"
  }
}
