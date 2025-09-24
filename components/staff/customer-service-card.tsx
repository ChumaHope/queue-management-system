"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Clock, User, Hash, AlertCircle } from "lucide-react"
import type { CustomerInService } from "@/lib/staff"

interface CustomerServiceCardProps {
  customer: CustomerInService | null
  isServing: boolean
  onStartService?: () => void
  onCompleteService?: (notes?: string) => void
  onCallNext?: () => void
}

const priorityColors = {
  normal: "bg-blue-500",
  priority: "bg-yellow-500",
  vip: "bg-purple-500",
}

export function CustomerServiceCard({
  customer,
  isServing,
  onStartService,
  onCompleteService,
  onCallNext,
}: CustomerServiceCardProps) {
  const [notes, setNotes] = useState("")
  const [isCompleting, setIsCompleting] = useState(false)

  const handleCompleteService = async () => {
    setIsCompleting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call
    onCompleteService?.(notes)
    setNotes("")
    setIsCompleting(false)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  if (!customer && !isServing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Next Customer</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <div className="text-muted-foreground mb-4">
            <User className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No customers in queue</p>
          </div>
          <Button onClick={onCallNext} disabled>
            Call Next Customer
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (!customer) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Ready for Next Customer</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <Button onClick={onCallNext} size="lg">
            Call Next Customer
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{isServing ? "Currently Serving" : "Next Customer"}</CardTitle>
          <Badge className={`${priorityColors[customer.priorityLevel as keyof typeof priorityColors]} text-white`}>
            {customer.priorityLevel.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3 text-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Customer</span>
            </div>
            <span className="font-medium">{customer.customerName}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <span>Service</span>
            </div>
            <span className="font-medium capitalize">{customer.serviceType.replace("_", " ")}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>Check-in</span>
            </div>
            <span className="font-medium">{formatTime(customer.checkInTime)}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
              <span>Wait Time</span>
            </div>
            <span className={`font-medium ${customer.waitTime > 10 ? "text-red-500" : ""}`}>
              {customer.waitTime} minutes
            </span>
          </div>
        </div>

        {isServing && (
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium mb-2 block">Service Notes (Optional)</label>
              <Textarea
                placeholder="Add any notes about the service provided..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
            <Button onClick={handleCompleteService} disabled={isCompleting} className="w-full">
              {isCompleting ? "Completing..." : "Complete Service"}
            </Button>
          </div>
        )}

        {!isServing && (
          <Button onClick={onStartService} className="w-full" size="lg">
            Start Service
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
