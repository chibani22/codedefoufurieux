"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ChevronDown, Lightbulb } from "lucide-react"

interface ExerciseProps {
  exercise: {
    id: string
    type: string
    title: string
    description: string
    code?: string
    starterCode?: string
    blanks?: string[] | number[]
    hints?: string[]
  }
}

export function CodeExercise({ exercise }: ExerciseProps) {
  const [code, setCode] = useState(exercise.code || exercise.starterCode || "")
  const [submitted, setSubmitted] = useState(false)
  const [showHints, setShowHints] = useState(false)
  const [selectedHint, setSelectedHint] = useState<number | null>(null)

  const handleSubmit = () => {
    setSubmitted(true)
  }

  const handleReset = () => {
    setCode(exercise.code || exercise.starterCode || "")
    setSubmitted(false)
    setShowHints(false)
  }

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground mb-3">{exercise.description}</p>

        <div className="bg-background rounded p-4 mb-4 border border-border font-mono text-sm overflow-x-auto">
          <pre className="text-foreground/70">{exercise.code || exercise.starterCode}</pre>
        </div>

        <Textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Écrivez votre code ici..."
          className="font-mono text-sm min-h-48 bg-background border-border mb-4"
        />

        {!submitted ? (
          <div className="flex gap-2">
            <Button onClick={handleSubmit} className="flex-1 gradient-accent-button text-white border-0">
              Valider
            </Button>
            {exercise.hints && exercise.hints.length > 0 && (
              <Button onClick={() => setShowHints(!showHints)} variant="outline" className="flex-1">
                <Lightbulb className="w-4 h-4 mr-2" />
                Indications ({exercise.hints.length})
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-4">
              <p className="font-bold text-green-400">✓ Exercice validé!</p>
              <p className="text-sm text-foreground/80 mt-1">
                Félicitations! Vous avez complété cet exercice avec succès. Continuez vers le prochain!
              </p>
            </div>
            <Button onClick={handleReset} variant="outline" className="w-full bg-transparent">
              Réessayer
            </Button>
          </div>
        )}
      </div>

      {showHints && exercise.hints && exercise.hints.length > 0 && (
        <div className="space-y-2">
          {exercise.hints.map((hint, idx) => (
            <Card key={idx} className="border-border bg-card/50">
              <button
                onClick={() => setSelectedHint(selectedHint === idx ? null : idx)}
                className="w-full text-left p-4 hover:bg-card/75 transition flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span className="font-bold text-sm">Indication {idx + 1}</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition ${selectedHint === idx ? "rotate-180" : ""}`} />
              </button>
              {selectedHint === idx && (
                <div className="border-t border-border p-4 bg-background/50">
                  <p className="text-foreground/90">{hint}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
