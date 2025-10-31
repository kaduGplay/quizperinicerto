"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

interface LandingPageProps {
  onStart: () => void
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#f5f5f0] rounded-3xl overflow-hidden shadow-2xl">
        <div className="pt-8 pb-6 flex justify-center">
          <Image
            src="/images/design-mode/logo.png"
            alt="Casa Perini Logo"
            width={200}
            height={60}
            className="h-auto"
            priority
          />
        </div>

        {/* Hero Image */}
        <div className="px-6 pb-6">
          <div className="relative w-full h-64 rounded-2xl overflow-hidden">
            <Image
              src="/images/design-mode/winery.png"
              alt="Casa Perini Winery"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <div className="px-6 pb-6">
          <h1 className="text-3xl font-bold text-center text-foreground mb-4">Quiz Pré Black Friday</h1>

          {/* Yellow Banner */}
          <div className="bg-[#F5B800] rounded-2xl p-4 mb-6">
            <p className="text-center font-bold text-foreground text-lg">Ganhe até 70% de desconto!</p>
          </div>

          {/* How it works */}
          <div className="space-y-3 mb-8">
            <h2 className="font-semibold text-foreground mb-3">Como funciona:</h2>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80">
                Responda 5 perguntas sobre a história e vinhos da Casa Perini
              </p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80">Cada resposta correta garante 14% de desconto</p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80">Se errar, receba uma dica e tente novamente</p>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80">Ao final, resgate seu desconto na loja Casa Perini</p>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={onStart}
            className="w-full bg-[#F5B800] hover:bg-[#E5A800] text-foreground font-bold text-lg py-6 rounded-2xl shadow-lg transition-all"
          >
            🍷 Iniciar Quiz
          </Button>
        </div>
      </div>
    </div>
  )
}
