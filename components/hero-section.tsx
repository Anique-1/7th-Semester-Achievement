"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 sm:px-6">
      <div className="text-center max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <Badge className="mb-4 sm:mb-6 px-3 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-lg bg-primary text-primary-foreground animate-pulse-glow">
            🎓 7th Semester Achievement
          </Badge>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-gradient text-balance leading-tight">
            Congratulations!
          </h1>

          <h2 className="text-xl sm:text-3xl md:text-5xl font-semibold mb-6 sm:mb-8 text-foreground text-balance leading-tight">
            You Made It This Far! 🌟
          </h2>

          <p className="text-base sm:text-xl md:text-2xl text-muted-foreground mb-8 sm:mb-12 leading-relaxed text-pretty px-4 sm:px-0">
            Your dedication, perseverance, and hard work have brought you to this incredible milestone. The journey of
            knowledge continues, and success awaits you at every step.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 px-4 sm:px-0">
            <div className="bg-card border border-primary/20 rounded-lg p-3 sm:p-4 shadow-lg animate-pulse-glow min-w-[80px] sm:min-w-auto">
              <div className="text-xl sm:text-2xl font-bold text-primary">7</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Semesters</div>
            </div>
            <div className="bg-card border border-secondary/20 rounded-lg p-3 sm:p-4 shadow-lg animate-pulse-glow min-w-[80px] sm:min-w-auto">
              <div className="text-xl sm:text-2xl font-bold text-secondary">∞</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Possibilities</div>
            </div>
            <div className="bg-card border border-accent/20 rounded-lg p-3 sm:p-4 shadow-lg animate-pulse-glow min-w-[80px] sm:min-w-auto">
              <div className="text-xl sm:text-2xl font-bold text-foreground">🏆</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Achievement</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}