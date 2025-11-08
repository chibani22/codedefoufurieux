"use client"

import { useState, useEffect } from "react"
import { CourseSidebar } from "@/components/course-sidebar"
import { ModuleViewer } from "@/components/module-viewer"
import { ProgressTracker } from "@/components/progress-tracker"
import coursesData from "@/data/courses.json"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Menu } from "lucide-react"

export default function CoursePythonPage() {
  const [currentModuleId, setCurrentModuleId] = useState(1)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    setIsAuthenticated(true)

    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Accès Protégé</h1>
          <p className="text-muted-foreground mb-8">Connectez-vous pour accéder aux cours</p>
          <a href="/connexion" className="inline-block">
            <Button className="gradient-accent-button text-white border-0">Se Connecter</Button>
          </a>
        </div>
      </div>
    )
  }

  const currentModule = coursesData.modules.find((m) => m.id === currentModuleId)
  if (!currentModule) return null

  const currentIndex = coursesData.modules.findIndex((m) => m.id === currentModuleId)
  const hasPrevious = currentIndex > 0
  const hasNext = currentIndex < coursesData.modules.length - 1

  const handlePrevious = () => {
    if (hasPrevious) {
      setCurrentModuleId(coursesData.modules[currentIndex - 1].id)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleNext = () => {
    if (hasNext) {
      setCurrentModuleId(coursesData.modules[currentIndex + 1].id)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:relative left-0 top-0 h-full z-40 transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <CourseSidebar
          modules={coursesData.modules}
          currentModuleId={currentModuleId}
          onModuleSelect={(id) => {
            setCurrentModuleId(id)
            setSidebarOpen(false)
          }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto flex flex-col w-full md:w-auto">
        {/* Header for Mobile */}
        <div className="md:hidden border-b border-border bg-card/50 sticky top-0 z-30 p-4 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu className="w-6 h-6" />
          </Button>
          <div className="flex-1 text-center">
            <h1 className="text-sm font-bold truncate">
              Module {currentIndex + 1}: {currentModule.shortTitle}
            </h1>
          </div>
          <div className="w-10" />
        </div>

        <div className="flex-1 p-4 md:p-8 max-w-4xl mx-auto w-full">
          <ModuleViewer module={currentModule} moduleNumber={currentIndex + 1} />

          {/* Progress Tracker - Mobile */}
          <div className="md:hidden mt-8">
            <ProgressTracker currentModuleId={currentIndex + 1} totalModules={coursesData.modules.length} />
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="border-t border-border bg-card/50 sticky bottom-0 p-4 md:p-6">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <Button
              onClick={handlePrevious}
              disabled={!hasPrevious}
              variant="outline"
              className="gap-2 w-full sm:w-auto bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Module Précédent</span>
              <span className="sm:hidden">Précédent</span>
            </Button>

            <div className="text-center order-3 sm:order-2 w-full sm:w-auto">
              <p className="text-xs md:text-sm text-muted-foreground">
                Module {currentIndex + 1} sur {coursesData.modules.length}
              </p>
              <div className="flex gap-1 md:gap-2 mt-2 justify-center">
                {coursesData.modules.map((m, idx) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setCurrentModuleId(m.id)
                      setSidebarOpen(false)
                    }}
                    className={`h-2 rounded-full transition ${
                      m.id === currentModuleId ? "gradient-accent w-8" : "bg-muted hover:bg-muted/70 w-2"
                    }`}
                  />
                ))}
              </div>
            </div>

            <Button
              onClick={handleNext}
              disabled={!hasNext}
              className="gap-2 gradient-accent-button text-white border-0 w-full sm:w-auto order-2 sm:order-3"
            >
              <span className="hidden sm:inline">Module Suivant</span>
              <span className="sm:hidden">Suivant</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Sidebar Progress - Desktop */}
      <div className="hidden lg:block w-80 bg-card border-l border-border p-6 space-y-6 overflow-y-auto">
        <div>
          <h3 className="font-bold mb-4">Votre Progression</h3>
          <ProgressTracker currentModuleId={currentIndex + 1} totalModules={coursesData.modules.length} />
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-sm">Conseils</h3>
          <div className="text-xs text-muted-foreground space-y-2">
            <p>✓ Prenez votre temps pour comprendre chaque concept</p>
            <p>✓ Complétez tous les exercices avant de passer au module suivant</p>
            <p>✓ Révisez les modules précédents si nécessaire</p>
            <p>✓ N'hésitez pas à utiliser les indications pour les exercices</p>
          </div>
        </div>
      </div>
    </div>
  )
}
