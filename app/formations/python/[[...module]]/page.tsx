"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import coursesData from "@/data/courses.json"

export default function FormationPage({ params }: { params: { module?: string[] } }) {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentModuleId, setCurrentModuleId] = useState(0)

  const moduleParam = params.module?.[0]
  const moduleId = moduleParam ? Number.parseInt(moduleParam) : 0

  useEffect(() => {
    const logged = typeof window !== "undefined" && sessionStorage.getItem("isLoggedIn") === "true"
    setIsLoggedIn(logged)

    if (moduleId !== 0 && !logged) {
      router.push("/connexion")
    }
  }, [moduleId, router])

  const currentModule = coursesData.modules.find((m) => m.id === moduleId)

  if (!currentModule) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="text-center text-muted-foreground">Module non trouvé</p>
        </div>
      </div>
    )
  }

  const availableModules = isLoggedIn ? coursesData.modules : [coursesData.modules[0]] // Only Module 0 for non-logged-in users

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1">
            <div className="space-y-2">
              <h3 className="font-bold text-sm text-muted-foreground uppercase mb-4">Modules</h3>
              {availableModules.map((module) => (
                <Link key={module.id} href={`/formations/python/${module.id}`}>
                  <button
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      module.id === moduleId
                        ? "bg-primary/20 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-card"
                    }`}
                  >
                    {module.shortTitle}
                  </button>
                </Link>
              ))}
            </div>
          </aside>

          {/* Content */}
          <div className="md:col-span-3">
            <div className="mb-8">
              <Link href="/formations">
                <Button variant="outline" size="sm">
                  ← Retour
                </Button>
              </Link>
            </div>

            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold mb-2 gradient-accent-text">{currentModule.title}</h1>
                <p className="text-muted-foreground">Durée: {currentModule.duration}</p>
                <p className="text-muted-foreground mt-4">{currentModule.description}</p>
              </div>

              {currentModule.sections.map((section) => (
                <div key={section.id} className="border-t border-border pt-8">
                  <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap mb-6">{section.content}</p>

                  {section.codeExamples && section.codeExamples.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Exemples de code:</h3>
                      <pre className="bg-card p-4 rounded-lg border border-border overflow-x-auto text-sm">
                        {section.codeExamples.join("\n")}
                      </pre>
                    </div>
                  )}

                  {section.quiz && section.quiz.length > 0 && (
                    <div className="mb-6 space-y-4">
                      <h3 className="text-lg font-semibold">Quiz:</h3>
                      {section.quiz.map((q, idx) => (
                        <div key={q.id} className="bg-card p-4 rounded-lg border border-border">
                          <p className="font-semibold mb-3">
                            {idx + 1}. {q.question}
                          </p>
                          <div className="space-y-2">
                            {q.options.map((option, optIdx) => (
                              <label key={optIdx} className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name={`quiz-${q.id}`} className="w-4 h-4" />
                                <span className="text-sm">{option}</span>
                              </label>
                            ))}
                          </div>
                          <Button size="sm" className="mt-4 gradient-accent-button text-white border-0">
                            Valider
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
