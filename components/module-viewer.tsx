"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QuizQuestion } from "./quiz-question"
import { CodeExercise } from "./code-exercise"
import { ChevronDown, ChevronUp } from "lucide-react"

interface Section {
  id: string
  title: string
  content: string
  codeExamples?: string[]
  quiz?: any[]
  exercise?: any
}

interface ModuleViewerProps {
  module: {
    id: number
    title: string
    description: string
    duration: string
    sections: Section[]
    synthesisExercise?: any
  }
  moduleNumber: number
}

export function ModuleViewer({ module, moduleNumber }: ModuleViewerProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(module.sections.map((s) => s.id).slice(0, 1))

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId],
    )
  }

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-border rounded-lg p-8">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-lg gradient-accent flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
            {moduleNumber}
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{module.title}</h1>
            <p className="text-lg text-muted-foreground mb-4">{module.description}</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Durée estimée: {module.duration}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {module.sections.map((section, idx) => (
          <Card key={section.id} className="border-border overflow-hidden">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full text-left p-6 hover:bg-card/50 transition flex items-center justify-between"
            >
              <div className="flex-1">
                <h3 className="text-xl font-bold">{section.title}</h3>
              </div>
              {expandedSections.includes(section.id) ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>

            {expandedSections.includes(section.id) && (
              <CardContent className="border-t border-border p-6 space-y-6 bg-background/50">
                {/* Content */}
                <div className="prose prose-invert max-w-none">
                  {section.content.split("\n").map(
                    (paragraph, i) =>
                      paragraph.trim() && (
                        <p key={i} className="text-foreground/90 leading-relaxed whitespace-pre-wrap">
                          {paragraph}
                        </p>
                      ),
                  )}
                </div>

                {/* Code Examples */}
                {section.codeExamples && section.codeExamples.length > 0 && (
                  <div>
                    <h4 className="font-bold mb-3">Exemples:</h4>
                    <div className="bg-card border border-border rounded-lg p-4 overflow-x-auto">
                      <pre className="text-sm font-mono text-foreground/80">{section.codeExamples.join("\n")}</pre>
                    </div>
                  </div>
                )}

                {/* Quiz */}
                {section.quiz && section.quiz.length > 0 && (
                  <div>
                    <h4 className="font-bold mb-4">Quiz:</h4>
                    <div className="space-y-6">
                      {section.quiz.map((q) => (
                        <QuizQuestion key={q.id} question={q} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Exercise */}
                {section.exercise && (
                  <div>
                    <h4 className="font-bold mb-4">{section.exercise.title}</h4>
                    <CodeExercise exercise={section.exercise} />
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {/* Synthesis Exercise */}
      {module.synthesisExercise && (
        <Card className="border-border border-2 border-accent/50 overflow-hidden">
          <CardHeader className="bg-accent/10">
            <CardTitle className="text-2xl">Exercice de Synthèse du Module {moduleNumber}</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-2">{module.synthesisExercise.title}</h3>
              <p className="text-muted-foreground mb-4">{module.synthesisExercise.description}</p>
            </div>
            <CodeExercise exercise={module.synthesisExercise} />
          </CardContent>
        </Card>
      )}
    </div>
  )
}
