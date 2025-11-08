"use client"

import { Card } from "@/components/ui/card"

interface SectionProgressProps {
  sections: any[]
  expandedSections: string[]
}

export function SectionProgress({ sections, expandedSections }: SectionProgressProps) {
  const completedCount = expandedSections.length
  const totalCount = sections.length
  const percentage = (completedCount / totalCount) * 100

  return (
    <Card className="border-border bg-card/50 p-4">
      <div className="text-xs text-muted-foreground mb-2">
        Sections visionnées: {completedCount}/{totalCount}
      </div>
      <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${percentage}%` }} />
      </div>
    </Card>
  )
}
