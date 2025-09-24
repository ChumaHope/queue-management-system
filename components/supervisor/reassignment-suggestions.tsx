"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, TrendingUp } from "lucide-react"
import type { ReassignmentSuggestion } from "@/lib/supervisor"

interface ReassignmentSuggestionsProps {
  suggestions: ReassignmentSuggestion[]
  onApplySuggestion?: (staffId: string, newWindow: string) => void
}

export function ReassignmentSuggestions({ suggestions, onApplySuggestion }: ReassignmentSuggestionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5" />
          <span>Routing Suggestions</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {suggestions.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No reassignment suggestions at this time</p>
              <p className="text-sm">Current staffing appears optimal</p>
            </div>
          ) : (
            suggestions.map((suggestion) => (
              <div key={suggestion.staffId} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="font-medium">{suggestion.staffName}</div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{suggestion.fromWindow}</span>
                      <ArrowRight className="h-3 w-3" />
                      <span>{suggestion.toWindow}</span>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => onApplySuggestion?.(suggestion.staffId, suggestion.toWindow)}>
                    Apply
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Reason:</span> {suggestion.reason}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {suggestion.impact}
                    </Badge>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
