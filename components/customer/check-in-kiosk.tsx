"use client"

import { useState, useEffect } from "react"
import { ServiceSelection } from "./service-selection"
import { QueueTicket } from "./queue-ticket"
import { QueueService, type ServiceType, type QueueEntry, type QueueStats } from "@/lib/queue"
import { useAuth } from "@/hooks/use-auth"
import { LiveQueueDisplay } from "@/components/realtime/live-queue-display"
import { Loader2 } from "lucide-react"

export function CheckInKiosk() {
  const { user } = useAuth()
  const [queueStats, setQueueStats] = useState<QueueStats[]>([])
  const [currentQueue, setCurrentQueue] = useState<QueueEntry | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isCheckingStatus, setIsCheckingStatus] = useState(true)

  const queueService = QueueService.getInstance()

  useEffect(() => {
    loadQueueStats()
    checkExistingQueue()
  }, [])

  const loadQueueStats = async () => {
    const stats = queueService.getQueueStats()
    setQueueStats(stats)
  }

  const checkExistingQueue = async () => {
    if (user) {
      const existingQueue = queueService.getCustomerQueue(user.id)
      setCurrentQueue(existingQueue)
    }
    setIsCheckingStatus(false)
  }

  const handleServiceSelect = async (serviceType: ServiceType) => {
    if (!user) return

    setIsLoading(true)
    try {
      const queueEntry = await queueService.checkIn(
        user.id,
        user.name,
        serviceType,
        user.role === "customer" ? "normal" : "priority",
      )
      setCurrentQueue(queueEntry)
      await loadQueueStats()
    } catch (error) {
      console.error("Check-in failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewService = () => {
    setCurrentQueue(null)
    loadQueueStats()
  }

  if (isCheckingStatus) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (currentQueue) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">Your queue status</p>
        </div>
        <QueueTicket queueEntry={currentQueue} onNewService={handleNewService} />
        <LiveQueueDisplay queueId={currentQueue.serviceType} title="Current Service Queue" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground">Please select the service you need</p>
      </div>

      <ServiceSelection queueStats={queueStats} onServiceSelect={handleServiceSelect} isLoading={isLoading} />

      <div className="grid gap-4 md:grid-cols-2">
        <LiveQueueDisplay queueId="general" title="General Banking" />
        <LiveQueueDisplay queueId="account_opening" title="Account Opening" />
        <LiveQueueDisplay queueId="loan_inquiry" title="Loan Services" />
        <LiveQueueDisplay queueId="investment" title="Investment Services" />
      </div>
    </div>
  )
}
