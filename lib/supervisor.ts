export interface QueueMetrics {
  serviceType: string
  waitingCustomers: number
  averageWaitTime: number
  activeWindows: number
  slaBreachRisk: "low" | "medium" | "high"
  peakHours: string
  completionRate: number
}

export interface StaffPerformance {
  id: string
  name: string
  assignedWindow: string
  status: "available" | "busy" | "break" | "offline"
  customersServed: number
  averageServiceTime: number
  efficiencyScore: number
  currentCustomer?: string
  serviceStartTime?: Date
}

export interface Alert {
  id: string
  type: "sla_breach" | "staff_shortage" | "system_issue" | "customer_complaint"
  severity: "low" | "medium" | "high" | "critical"
  message: string
  timestamp: Date
  resolved: boolean
  assignedTo?: string
}

export interface ReassignmentSuggestion {
  staffId: string
  staffName: string
  fromWindow: string
  toWindow: string
  reason: string
  impact: string
}

export class SupervisorService {
  private static instance: SupervisorService
  private alerts: Alert[] = [
    {
      id: "alert-1",
      type: "sla_breach",
      severity: "high",
      message: "Configuration queue exceeding 15-minute SLA target",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      resolved: false,
    },
    {
      id: "alert-2",
      type: "staff_shortage",
      severity: "medium",
      message: "Low staff coverage for peak hours (10:00-12:00)",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      resolved: false,
    },
    {
      id: "alert-3",
      type: "system_issue",
      severity: "low",
      message: "Window 3 display system needs attention",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      resolved: true,
    },
  ]

  static getInstance(): SupervisorService {
    if (!SupervisorService.instance) {
      SupervisorService.instance = new SupervisorService()
    }
    return SupervisorService.instance
  }

  getQueueMetrics(): QueueMetrics[] {
    return [
      {
        serviceType: "Configuration",
        waitingCustomers: 12,
        averageWaitTime: 8.5,
        activeWindows: 3,
        slaBreachRisk: "high",
        peakHours: "09:30-11:00",
        completionRate: 92,
      },
      {
        serviceType: "Record Check-in",
        waitingCustomers: 5,
        averageWaitTime: 4.2,
        activeWindows: 2,
        slaBreachRisk: "medium",
        peakHours: "10:00-12:00",
        completionRate: 96,
      },
      {
        serviceType: "Sales Queries",
        waitingCustomers: 8,
        averageWaitTime: 6.1,
        activeWindows: 4,
        slaBreachRisk: "low",
        peakHours: "14:00-16:00",
        completionRate: 94,
      },
      {
        serviceType: "Technical Support",
        waitingCustomers: 3,
        averageWaitTime: 12.3,
        activeWindows: 2,
        slaBreachRisk: "medium",
        peakHours: "11:00-13:00",
        completionRate: 88,
      },
    ]
  }

  getStaffPerformance(): StaffPerformance[] {
    return [
      {
        id: "staff-1",
        name: "Jane Mitchell",
        assignedWindow: "Window 1",
        status: "busy",
        customersServed: 23,
        averageServiceTime: 8.5,
        efficiencyScore: 92,
        currentCustomer: "John Smith",
        serviceStartTime: new Date(Date.now() - 5 * 60 * 1000),
      },
      {
        id: "staff-2",
        name: "Tawanda Khumalo",
        assignedWindow: "Window 2",
        status: "available",
        customersServed: 18,
        averageServiceTime: 6.2,
        efficiencyScore: 78,
      },
      {
        id: "staff-3",
        name: "Priya Sharma",
        assignedWindow: "Window 3",
        status: "busy",
        customersServed: 31,
        averageServiceTime: 5.8,
        efficiencyScore: 88,
        currentCustomer: "Sarah Johnson",
        serviceStartTime: new Date(Date.now() - 12 * 60 * 1000),
      },
      {
        id: "staff-4",
        name: "Mike Chen",
        assignedWindow: "Window 4",
        status: "break",
        customersServed: 15,
        averageServiceTime: 7.1,
        efficiencyScore: 85,
      },
    ]
  }

  getAlerts(): Alert[] {
    return this.alerts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
  }

  getActiveAlerts(): Alert[] {
    return this.alerts.filter((alert) => !alert.resolved)
  }

  resolveAlert(alertId: string): void {
    const alert = this.alerts.find((a) => a.id === alertId)
    if (alert) {
      alert.resolved = true
    }
  }

  getReassignmentSuggestions(): ReassignmentSuggestion[] {
    return [
      {
        staffId: "staff-2",
        staffName: "Tawanda Khumalo",
        fromWindow: "Window 2",
        toWindow: "Window 5",
        reason: "High demand for Configuration services",
        impact: "Reduce wait time by 3-5 minutes",
      },
      {
        staffId: "staff-4",
        staffName: "Mike Chen",
        fromWindow: "Window 4",
        toWindow: "Window 6",
        reason: "Enable overflow routing for Record Check-in",
        impact: "Prevent SLA breach risk",
      },
    ]
  }

  reassignStaff(staffId: string, newWindow: string): boolean {
    // Mock reassignment logic
    console.log(`Reassigning staff ${staffId} to ${newWindow}`)
    return true
  }

  getTodayStats() {
    return {
      totalCustomers: 156,
      averageWaitTime: 6.8,
      customerSatisfaction: 4.6,
      slaCompliance: 94,
      peakHour: "10:30 AM",
      noShowRate: 5,
    }
  }
}
