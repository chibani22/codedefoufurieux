"use client"

import { Card, CardContent } from "@/components/ui/card"

interface ProgressTrackerProps {
  currentModuleId: number
  totalModules: number
  completedModules?: number[]
}

export function ProgressTracker({ currentModuleId, totalModules, completedModules = [] }: ProgressTrackerProps) {
  const progress = (Math.min(currentModuleId, totalModules) / totalModules) * 100

  return (
    <Card className="border-border bg-card/50">
      <CardContent className="pt-6">
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-sm">Progression globale</h3>
            <span className="text-sm text-muted-foreground">
              {currentModuleId}/{totalModules} modules
            </span>
          </div>

          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full gradient-accent transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          <p className="text-xs text-muted-foreground">
            Vous êtes dans le Module {currentModuleId}. Continuez à progresser!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
