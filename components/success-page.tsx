"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

interface SuccessPageProps {
  discount: number
  onRetake: () => void
}

export function SuccessPage({ discount, onRetake }: SuccessPageProps) {
  useEffect(() => {
    // Create confetti elements
    const confettiCount = 100
    const confettiContainer = document.createElement("div")
    confettiContainer.className = "confetti-container"
    document.body.appendChild(confettiContainer)

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement("div")
      confetti.className = "confetti"
      confetti.style.left = Math.random() * 100 + "%"
      confetti.style.animationDelay = Math.random() * 3 + "s"
      confetti.style.backgroundColor = ["#F5B800", "#10b981", "#ef4444", "#3b82f6", "#8b5cf6"][
        Math.floor(Math.random() * 5)
      ]
      confettiContainer.appendChild(confetti)
    }

    // Cleanup after animation
    const timer = setTimeout(() => {
      confettiContainer.remove()
    }, 5000)

    return () => {
      clearTimeout(timer)
      confettiContainer.remove()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#f5f5f0] rounded-3xl overflow-hidden shadow-2xl relative z-10">
        {/* Logo */}
        <div className="pt-8 pb-6 flex justify-center">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-V9UUqkd02GDVudBiHFYcJgqlzBHgyC.png"
            alt="Casa Perini"
            className="h-12 object-contain"
          />
        </div>

        {/* Content */}
        <div className="px-6 pb-8 text-center">
          <div className="text-6xl mb-4 animate-bounce">🎉</div>
          <h1 className="text-4xl font-bold text-foreground mb-4 animate-pulse">Parabéns!</h1>

          <p className="text-muted-foreground mb-6">Você conquistou</p>

          <div className="mb-6">
            <p className="text-7xl font-bold text-success animate-scale">{discount}%</p>
          </div>

          <p className="text-xl font-semibold text-foreground mb-8">de desconto na Pré Black Friday!</p>

          <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            Use seu desconto em nossa seleção especial de vinhos premium
          </p>

          {/* Buttons */}
          <div className="space-y-3">
            <a href="https://loja.casasperini.shop/" target="_blank" rel="noopener noreferrer" className="block">
              <Button className="w-full bg-[#F5B800] hover:bg-[#E5A800] text-foreground font-bold text-lg py-6 rounded-2xl shadow-lg transition-all">
                Resgatar Desconto
              </Button>
            </a>

            <Button
              onClick={onRetake}
              variant="outline"
              className="w-full bg-white hover:bg-gray-100 text-foreground font-medium py-6 rounded-2xl border-2 border-gray-300"
            >
              Refazer Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
