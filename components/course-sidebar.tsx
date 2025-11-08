"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Module {
  id: number
  title: string
  shortTitle: string
  duration: string
}

interface CourseSidebarProps {
  modules: Module[]
  currentModuleId: number
  onModuleSelect: (id: number) => void
}

export function CourseSidebar({ modules, currentModuleId, onModuleSelect }: CourseSidebarProps) {
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col max-h-screen sticky top-0">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logooo-ljUR876GY9o6aE0lRNfqJxcAfcorzc.png"
            alt="Logo"
            className="h-6 w-auto"
          />
          <span className="font-bold text-lg">PASSERELLE</span>
        </div>
        <h2 className="font-bold text-xl mb-2">Cours Python</h2>
        <p className="text-sm text-muted-foreground">7 modules progressifs</p>
      </div>

      {/* Modules List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {modules.map((module) => {
          const isActive = module.id === currentModuleId
          return (
            <button
              key={module.id}
              onClick={() => onModuleSelect(module.id)}
              className={`w-full text-left p-4 rounded-lg transition border-2 ${
                isActive
                  ? "bg-primary/10 border-primary"
                  : "bg-background border-border hover:border-primary/50 hover:bg-card/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-1 font-bold text-sm flex-shrink-0 w-6 h-6 rounded flex items-center justify-center ${
                    isActive ? "bg-primary text-white" : "bg-muted text-foreground"
                  }`}
                >
                  {module.id}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm line-clamp-2">{module.shortTitle}</p>
                  <p className="text-xs text-muted-foreground mt-1">{module.duration}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-border p-4 space-y-2">
        <Link href="/" className="block">
          <Button variant="outline" className="w-full justify-start bg-transparent">
            ← Retour à l'accueil
          </Button>
        </Link>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          Profil
        </Button>
      </div>
    </div>
  )
}
