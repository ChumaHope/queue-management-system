"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, MapPin } from "lucide-react"
import type { ServiceType, QueueStats } from "@/lib/queue"

interface ServiceSelectionProps {
  queueStats: QueueStats[]
  onServiceSelect: (serviceType: ServiceType) => void
  isLoading?: boolean
}

const serviceConfig = {
  configuration: {
    title: "Configuration Services",
    description: "Account setup, device configuration, and system settings",
    icon: "⚙️",
  },
  record_checkin: {
    title: "Record Check-in",
    description: "Document verification, record updates, and data entry",
    icon: "📋",
  },
  sales_queries: {
    title: "Sales Queries",
    description: "Product information, pricing, and purchase assistance",
    icon: "💼",
  },
  technical_support: {
    title: "Technical Support",
    description: "Troubleshooting, repairs, and technical assistance",
    icon: "🔧",
  },
}

export function ServiceSelection({ queueStats, onServiceSelect, isLoading }: ServiceSelectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null)

  const handleServiceSelect = (serviceType: ServiceType) => {
    setSelectedService(serviceType)
    onServiceSelect(serviceType)
  }

  const getRiskColor = (risk: "low" | "medium" | "high") => {
    switch (risk) {
      case "low":
        return "bg-green-500"
      case "medium":
        return "bg-yellow-500"
      case "high":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Select Your Service</h2>
        <p className="text-muted-foreground">Choose the service you need assistance with</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {queueStats.map((stats) => {
          const config = serviceConfig[stats.serviceType]
          const isSelected = selectedService === stats.serviceType

          return (
            <Card
              key={stats.serviceType}
              className={`cursor-pointer transition-all hover:shadow-md ${isSelected ? "ring-2 ring-primary" : ""}`}
              onClick={() => !isLoading && handleServiceSelect(stats.serviceType)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{config.icon}</span>
                    <div>
                      <CardTitle className="text-lg">{config.title}</CardTitle>
                      <CardDescription className="text-sm">{config.description}</CardDescription>
                    </div>
                  </div>
                  <Badge className={`${getRiskColor(stats.slaBreachRisk)} text-white`}>
                    {stats.slaBreachRisk.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{stats.waitingCustomers} waiting</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{stats.averageWaitTime}min avg</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{stats.activeWindows} windows</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {selectedService && (
        <div className="text-center">
          <Button size="lg" disabled={isLoading}>
            {isLoading ? "Processing..." : "Confirm Selection"}
          </Button>
        </div>
      )}
    </div>
  )
}
