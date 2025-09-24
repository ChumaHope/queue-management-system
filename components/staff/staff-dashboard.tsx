"use client"

import { useState, useEffect } from "react"
import { StaffStatusCard } from "./staff-status-card"
import { CustomerServiceCard } from "./customer-service-card"
import { QueueOverview } from "./queue-overview"
import { StaffService, type StaffMember, type StaffStatus, type CustomerInService } from "@/lib/staff"
import { useAuth } from "@/hooks/use-auth"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

export function StaffDashboard() {
  const { user } = useAuth()
  const [staff, setStaff] = useState<StaffMember | null>(null)
  const [currentCustomer, setCurrentCustomer] = useState<CustomerInService | null>(null)
  const [nextCustomer, setNextCustomer] = useState<CustomerInService | null>(null)
  const [queue, setQueue] = useState<CustomerInService[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const staffService = StaffService.getInstance()

  useEffect(() => {
    loadStaffData()
  }, [user])

  const loadStaffData = async () => {
    if (!user) return

    // Mock staff ID mapping - in real app, this would come from user profile
    const staffId = "staff-1" // This would be user.staffId or similar

    const staffMember = staffService.getStaffMember(staffId)
    if (staffMember) {
      setStaff(staffMember)

      if (staffMember.status === "busy") {
        const current = staffService.getCurrentCustomer(staffId)
        setCurrentCustomer(current)
      } else {
        const next = staffService.getNextCustomer(staffId)
        setNextCustomer(next)
      }

      const staffQueue = staffService.getStaffQueue(staffId)
      setQueue(staffQueue)
    }

    setIsLoading(false)
  }

  const handleStatusChange = (status: StaffStatus) => {
    if (!staff) return

    staffService.updateStaffStatus(staff.id, status)
    setStaff({ ...staff, status })
  }

  const handleStartService = () => {
    if (!staff || !nextCustomer) return

    staffService.startService(staff.id, nextCustomer.id)
    setCurrentCustomer(nextCustomer)
    setNextCustomer(null)
    setStaff({ ...staff, status: "busy", currentCustomerId: nextCustomer.id })
  }

  const handleCompleteService = (notes?: string) => {
    if (!staff) return

    staffService.completeService(staff.id, notes)
    setCurrentCustomer(null)
    setStaff({ ...staff, status: "available", currentCustomerId: undefined })

    // Load next customer
    const next = staffService.getNextCustomer(staff.id)
    setNextCustomer(next)
  }

  const handleCallNext = () => {
    if (!staff) return

    const next = staffService.getNextCustomer(staff.id)
    setNextCustomer(next)
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!staff) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Staff Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Unable to load staff information. Please contact your supervisor.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <StaffStatusCard staff={staff} onStatusChange={handleStatusChange} />
        </div>

        <div className="lg:col-span-2">
          <CustomerServiceCard
            customer={currentCustomer || nextCustomer}
            isServing={staff.status === "busy"}
            onStartService={handleStartService}
            onCompleteService={handleCompleteService}
            onCallNext={handleCallNext}
          />
        </div>
      </div>

      <QueueOverview queue={queue} windowName={staff.assignedWindow} />
    </div>
  )
}
