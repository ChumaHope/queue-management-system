"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Settings, Save } from "lucide-react"
import type { SystemConfig } from "@/lib/admin"

interface SystemConfigProps {
  config: SystemConfig[]
  onUpdateConfig: (id: string, value: string | number | boolean) => void
}

const categoryColors = {
  queue: "bg-blue-500",
  service: "bg-green-500",
  notification: "bg-yellow-500",
  system: "bg-purple-500",
}

export function SystemConfigPanel({ config, onUpdateConfig }: SystemConfigProps) {
  const [editingValues, setEditingValues] = useState<Record<string, string | number | boolean>>({})
  const [hasChanges, setHasChanges] = useState(false)

  const handleValueChange = (id: string, value: string | number | boolean) => {
    setEditingValues((prev) => ({ ...prev, [id]: value }))
    setHasChanges(true)
  }

  const handleSave = () => {
    Object.entries(editingValues).forEach(([id, value]) => {
      onUpdateConfig(id, value)
    })
    setEditingValues({})
    setHasChanges(false)
  }

  const getCurrentValue = (item: SystemConfig) => {
    return editingValues[item.id] !== undefined ? editingValues[item.id] : item.value
  }

  const groupedConfig = config.reduce(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = []
      acc[item.category].push(item)
      return acc
    },
    {} as Record<string, SystemConfig[]>,
  )

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>System Configuration</span>
          </CardTitle>
          {hasChanges && (
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(groupedConfig).map(([category, items]) => (
          <div key={category}>
            <div className="flex items-center space-x-2 mb-4">
              <Badge className={`${categoryColors[category as keyof typeof categoryColors]} text-white`}>
                {category.toUpperCase()}
              </Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.map((item) => (
                <div key={item.id} className="space-y-2 p-4 border rounded-lg">
                  <Label className="font-medium">{item.name}</Label>
                  <p className="text-sm text-muted-foreground">{item.description}</p>

                  {item.type === "boolean" && (
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={getCurrentValue(item) as boolean}
                        onCheckedChange={(checked) => handleValueChange(item.id, checked)}
                      />
                      <span className="text-sm">{getCurrentValue(item) ? "Enabled" : "Disabled"}</span>
                    </div>
                  )}

                  {item.type === "number" && (
                    <Input
                      type="number"
                      value={getCurrentValue(item) as number}
                      onChange={(e) => handleValueChange(item.id, Number.parseInt(e.target.value))}
                    />
                  )}

                  {item.type === "string" && (
                    <Input
                      type="text"
                      value={getCurrentValue(item) as string}
                      onChange={(e) => handleValueChange(item.id, e.target.value)}
                    />
                  )}

                  {item.type === "select" && item.options && (
                    <Select
                      value={getCurrentValue(item) as string}
                      onValueChange={(value) => handleValueChange(item.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {item.options.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
