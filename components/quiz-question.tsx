"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2, XCircle } from "lucide-react"

interface QuestionProps {
  question: {
    id: string
    type: string
    question: string
    options: string[]
    correctAnswer: number
    explanation: string
  }
}

export function QuizQuestion({ question }: QuestionProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const isCorrect = selected === question.correctAnswer
  const hasAnswered = submitted && selected !== null

  const handleSubmit = () => {
    if (selected !== null) {
      setSubmitted(true)
      setShowExplanation(true)
    }
  }

  const handleReset = () => {
    setSelected(null)
    setSubmitted(false)
    setShowExplanation(false)
  }

  return (
    <Card className="border-border bg-card/50 p-6 space-y-4">
      <p className="font-bold text-foreground whitespace-pre-wrap">{question.question}</p>

      <div className="space-y-3">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => !submitted && setSelected(idx)}
            disabled={submitted}
            className={`w-full text-left p-4 rounded-lg border-2 transition ${
              selected === idx
                ? isCorrect && submitted
                  ? "border-green-500 bg-green-500/10"
                  : "border-primary bg-primary/10"
                : submitted && idx === question.correctAnswer
                  ? "border-green-500 bg-green-500/10"
                  : "border-border hover:border-primary/50"
            } ${submitted ? "cursor-default" : "cursor-pointer"}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                  selected === idx ? "border-primary bg-primary" : "border-muted"
                }`}
              >
                {selected === idx &&
                  submitted &&
                  (isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  ) : (
                    <XCircle className="w-4 h-4 text-white" />
                  ))}
              </div>
              <span className="text-foreground">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {!submitted ? (
        <Button
          onClick={handleSubmit}
          disabled={selected === null}
          className="w-full gradient-accent-button text-white border-0"
        >
          Valider la Réponse
        </Button>
      ) : (
        <div className="space-y-4">
          <div
            className={`p-4 rounded-lg ${
              isCorrect ? "bg-green-500/10 border border-green-500/50" : "bg-red-500/10 border border-red-500/50"
            }`}
          >
            <p className={`font-bold ${isCorrect ? "text-green-400" : "text-red-400"}`}>
              {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
            </p>
          </div>

          {showExplanation && (
            <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4">
              <p className="font-bold mb-2 text-blue-400">Explication:</p>
              <p className="text-foreground/90">{question.explanation}</p>
            </div>
          )}

          <Button onClick={handleReset} variant="outline" className="w-full bg-transparent">
            Réessayer
          </Button>
        </div>
      )}
    </Card>
  )
}
