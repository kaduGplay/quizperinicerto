"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { QuizQuestion } from "@/components/quiz-question"
import { SuccessPage } from "@/components/success-page"

export type Question = {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

const questions: Question[] = [
  {
    id: 1,
    question: "Em que ano a Casa Perini foi fundada?",
    options: ["1929", "1975", "1980", "1985"],
    correctAnswer: 0,
  },
  {
    id: 2,
    question: "Qual é a principal região vinícola onde a Casa Perini está localizada?",
    options: ["Vale dos Vinhedos", "Campanha Gaúcha", "Serra Gaúcha", "Vale do São Francisco"],
    correctAnswer: 0,
  },
  {
    id: 3,
    question: "Qual variedade de uva é mais associada aos vinhos tintos da Casa Perini?",
    options: ["Cabernet Sauvignon", "Merlot", "Tannat", "Malbec"],
    correctAnswer: 2,
  },
  {
    id: 4,
    question: "Qual é o tipo de vinho espumante mais famoso produzido pela Casa Perini?",
    options: ["Prosecco", "Champagne", "Espumante Brut", "Asti"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "Qual característica define melhor a filosofia da Casa Perini?",
    options: [
      "Produção em massa",
      "Tradição familiar e qualidade",
      "Vinhos exclusivamente importados",
      "Foco apenas em vinhos blancos",
    ],
    correctAnswer: 1,
  },
]

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<"landing" | "quiz" | "success">("landing")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [wrongAttempts, setWrongAttempts] = useState(0)

  const handleStartQuiz = () => {
    setCurrentScreen("quiz")
    setCurrentQuestionIndex(0)
    setCorrectAnswers(0)
    setWrongAttempts(0)
  }

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1)
      setWrongAttempts(0)

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1)
      } else {
        setCurrentScreen("success")
      }
    } else {
      const newAttempts = wrongAttempts + 1
      setWrongAttempts(newAttempts)

      if (newAttempts >= 3) {
        setTimeout(() => {
          handleStartQuiz()
        }, 1500)
      }
    }
  }

  const handleRetakeQuiz = () => {
    setCurrentScreen("landing")
    setCurrentQuestionIndex(0)
    setCorrectAnswers(0)
    setWrongAttempts(0)
  }

  const discount = currentScreen === "success" ? 70 : correctAnswers * 14

  if (currentScreen === "landing") {
    return <LandingPage onStart={handleStartQuiz} />
  }

  if (currentScreen === "quiz") {
    return (
      <QuizQuestion
        question={questions[currentQuestionIndex]}
        currentQuestion={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        currentDiscount={correctAnswers * 14}
        onAnswer={handleAnswer}
        wrongAttempts={wrongAttempts}
      />
    )
  }

  return <SuccessPage discount={discount} onRetake={handleRetakeQuiz} />
}
