export type StaffStatus = "available" | "busy" | "break" | "offline"

export interface StaffMember {
  id: string
  name: string
  email: string
  skills: string[]
  assignedWindow: string
  status: StaffStatus
  currentCustomerId?: string
  serviceStartTime?: Date
  totalCustomersServed: number
  averageServiceTime: number
  efficiencyScore: number
}

export interface CustomerInService {
  id: string
  queueEntryId: string
  customerName: string
  serviceType: string
  checkInTime: Date
  waitTime: number
  priorityLevel: string
  notes?: string
}

// Extended queue service for staff operations
export class StaffService {
  private static instance: StaffService
  private staffMembers: StaffMember[] = [
    {
      id: "staff-1",
      name: "Jane Mitchell",
      email: "jane@qms.com",
      skills: ["configuration", "technical_support"],
      assignedWindow: "Window 1",
      status: "available",
      totalCustomersServed: 23,
      averageServiceTime: 8.5,
      efficiencyScore: 92,
    },
    {
      id: "staff-2",
      name: "Tawanda Khumalo",
      email: "tawanda@qms.com",
      skills: ["sales_queries", "record_checkin"],
      assignedWindow: "Window 2",
      status: "available",
      totalCustomersServed: 18,
      averageServiceTime: 6.2,
      efficiencyScore: 78,
    },
    {
      id: "staff-3",
      name: "Priya Sharma",
      email: "priya@qms.com",
      skills: ["record_checkin", "configuration"],
      assignedWindow: "Window 3",
      status: "busy",
      currentCustomerId: "customer-1",
      serviceStartTime: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      totalCustomersServed: 31,
      averageServiceTime: 5.8,
      efficiencyScore: 88,
    },
  ]

  static getInstance(): StaffService {
    if (!StaffService.instance) {
      StaffService.instance = new StaffService()
    }
    return StaffService.instance
  }

  getStaffMember(staffId: string): StaffMember | null {
    return this.staffMembers.find((staff) => staff.id === staffId) || null
  }

  updateStaffStatus(staffId: string, status: StaffStatus): void {
    const staff = this.staffMembers.find((s) => s.id === staffId)
    if (staff) {
      staff.status = status
      if (status !== "busy") {
        staff.currentCustomerId = undefined
        staff.serviceStartTime = undefined
      }
    }
  }

  getNextCustomer(staffId: string): CustomerInService | null {
    const staff = this.getStaffMember(staffId)
    if (!staff) return null

    // Mock next customer based on staff skills
    const mockCustomers: CustomerInService[] = [
      {
        id: "customer-1",
        queueEntryId: "queue-1",
        customerName: "John Smith",
        serviceType: "configuration",
        checkInTime: new Date(Date.now() - 12 * 60 * 1000),
        waitTime: 12,
        priorityLevel: "normal",
      },
      {
        id: "customer-2",
        queueEntryId: "queue-2",
        customerName: "Sarah Johnson",
        serviceType: "technical_support",
        checkInTime: new Date(Date.now() - 8 * 60 * 1000),
        waitTime: 8,
        priorityLevel: "priority",
      },
      {
        id: "customer-3",
        queueEntryId: "queue-3",
        customerName: "Mike Davis",
        serviceType: "sales_queries",
        checkInTime: new Date(Date.now() - 15 * 60 * 1000),
        waitTime: 15,
        priorityLevel: "vip",
      },
    ]

    // Return customer that matches staff skills
    return mockCustomers.find((customer) => staff.skills.includes(customer.serviceType)) || null
  }

  startService(staffId: string, customerId: string): void {
    const staff = this.staffMembers.find((s) => s.id === staffId)
    if (staff) {
      staff.status = "busy"
      staff.currentCustomerId = customerId
      staff.serviceStartTime = new Date()
    }
  }

  completeService(staffId: string, notes?: string): void {
    const staff = this.staffMembers.find((s) => s.id === staffId)
    if (staff && staff.serviceStartTime) {
      const serviceTime = (Date.now() - staff.serviceStartTime.getTime()) / (1000 * 60)
      staff.totalCustomersServed += 1
      staff.averageServiceTime = (staff.averageServiceTime + serviceTime) / 2
      staff.status = "available"
      staff.currentCustomerId = undefined
      staff.serviceStartTime = undefined
    }
  }

  getCurrentCustomer(staffId: string): CustomerInService | null {
    const staff = this.getStaffMember(staffId)
    if (!staff || !staff.currentCustomerId) return null

    // Mock current customer data
    return {
      id: staff.currentCustomerId,
      queueEntryId: "queue-current",
      customerName: "Current Customer",
      serviceType: staff.skills[0],
      checkInTime: staff.serviceStartTime || new Date(),
      waitTime: staff.serviceStartTime ? Math.floor((Date.now() - staff.serviceStartTime.getTime()) / (1000 * 60)) : 0,
      priorityLevel: "normal",
    }
  }

  getStaffQueue(staffId: string): CustomerInService[] {
    const staff = this.getStaffMember(staffId)
    if (!staff) return []

    // Mock queue for staff member
    return [
      {
        id: "customer-4",
        queueEntryId: "queue-4",
        customerName: "Alice Brown",
        serviceType: staff.skills[0],
        checkInTime: new Date(Date.now() - 5 * 60 * 1000),
        waitTime: 5,
        priorityLevel: "normal",
      },
      {
        id: "customer-5",
        queueEntryId: "queue-5",
        customerName: "Bob Wilson",
        serviceType: staff.skills[0],
        checkInTime: new Date(Date.now() - 3 * 60 * 1000),
        waitTime: 3,
        priorityLevel: "priority",
      },
    ]
  }
}
