"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { Question } from "@/app/page"

interface QuizQuestionProps {
  question: Question
  currentQuestion: number
  totalQuestions: number
  currentDiscount: number
  onAnswer: (isCorrect: boolean) => void
  wrongAttempts: number
}

export function QuizQuestion({
  question,
  currentQuestion,
  totalQuestions,
  currentDiscount,
  onAnswer,
  wrongAttempts,
}: QuizQuestionProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showError, setShowError] = useState(false)

  const handleOptionClick = (index: number) => {
    setSelectedOption(index)
    const isCorrect = index === question.correctAnswer

    if (!isCorrect) {
      setShowError(true)
    }

    setTimeout(() => {
      onAnswer(isCorrect)
      setSelectedOption(null)
      setShowError(false)
    }, 1000)
  }

  const progress = ((currentQuestion - 1) / totalQuestions) * 100
  const remainingAttempts = 3 - wrongAttempts

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#f5f5f0] rounded-3xl overflow-hidden shadow-2xl">
        {/* Logo */}
        <div className="pt-8 pb-6 flex justify-center">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-V9UUqkd02GDVudBiHFYcJgqlzBHgyC.png"
            alt="Casa Perini"
            className="h-12 object-contain"
          />
        </div>

        {/* Title */}
        <div className="px-6 pb-4">
          <h1 className="text-2xl font-bold text-center text-foreground">Quiz Pré Black Friday</h1>
        </div>

        {/* Yellow Banner */}
        <div className="px-6 pb-6">
          <div className="bg-[#F5B800] rounded-2xl p-4">
            <p className="text-center font-bold text-foreground">Responda corretamente e ganhe até 70% de desconto!</p>
          </div>
        </div>

        {/* Question Progress */}
        <div className="px-6 pb-4">
          <div className="bg-white rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Pergunta</p>
              <p className="font-bold text-foreground">
                {currentQuestion} de {totalQuestions}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">Desconto</p>
              <p className="font-bold text-2xl text-success">{currentDiscount}%</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pb-6">
          <div className="h-2 bg-gray-300 rounded-full overflow-hidden">
            <div className="h-full bg-success transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {showError && (
          <div className="px-6 pb-4">
            <div className="bg-red-100 border-2 border-red-500 rounded-2xl p-4 animate-shake">
              <p className="text-center font-bold text-red-700">
                Resposta incorreta! Você tem {remainingAttempts} {remainingAttempts === 1 ? "chance" : "chances"}{" "}
                restante{remainingAttempts === 1 ? "" : "s"}.
              </p>
              {remainingAttempts === 0 && (
                <p className="text-center text-sm text-red-600 mt-2">Voltando ao início do quiz...</p>
              )}
            </div>
          </div>
        )}

        {/* Question */}
        <div className="px-6 pb-6">
          <div className="bg-white rounded-2xl p-6 mb-4">
            <h2 className="text-lg font-semibold text-foreground text-balance">{question.question}</h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleOptionClick(index)}
                disabled={selectedOption !== null}
                className={`w-full bg-white hover:bg-gray-100 text-foreground font-medium text-left py-6 px-6 rounded-2xl border-2 border-transparent transition-all ${
                  selectedOption === index
                    ? index === question.correctAnswer
                      ? "border-success bg-success/10"
                      : "border-destructive bg-destructive/10"
                    : ""
                }`}
                variant="outline"
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
