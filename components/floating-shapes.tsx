"use client"

import { useEffect, useState } from "react"

export function FloatingShapes() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden geometric-pattern">
      {/* Mobile-optimized floating geometric shapes - smaller and fewer */}
      <div className="absolute top-20 left-4 sm:left-10 w-8 sm:w-16 h-8 sm:h-16 bg-primary/20 rounded-lg animate-float transform rotate-45" />
      <div className="absolute top-32 sm:top-40 right-4 sm:right-20 w-6 sm:w-12 h-6 sm:h-12 bg-secondary/20 rounded-full animate-float-slow" />
      <div
        className="absolute top-48 sm:top-60 left-1/4 w-10 sm:w-20 h-10 sm:h-20 bg-accent/20 transform rotate-12 animate-float"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
      />

      <div className="absolute bottom-32 sm:bottom-40 right-4 sm:right-10 w-8 sm:w-14 h-8 sm:h-14 bg-primary/20 rounded-full animate-float-slow" />
      <div
        className="absolute bottom-48 sm:bottom-60 left-4 sm:left-16 w-10 sm:w-18 h-10 sm:h-18 bg-secondary/20 transform rotate-45 animate-float"
        style={{ clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" }}
      />
      <div className="absolute bottom-20 right-1/4 sm:right-1/3 w-8 sm:w-16 h-8 sm:h-16 bg-accent/20 rounded-lg animate-float-slow transform rotate-12" />

      <div
        className="absolute top-1/2 left-2 sm:left-8 w-6 sm:w-10 h-6 sm:h-10 bg-primary/20 transform rotate-45 animate-float"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
      />
      <div className="absolute top-1/3 right-2 sm:right-8 w-8 sm:w-12 h-8 sm:h-12 bg-secondary/20 rounded-full animate-float-slow" />
      <div
        className="absolute top-3/4 left-1/2 w-8 sm:w-14 h-8 sm:h-14 bg-accent/20 transform rotate-12 animate-float"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
      />

      {/* Islamic geometric patterns - hidden on very small screens */}
      <div className="hidden sm:block absolute top-32 right-1/4 w-16 sm:w-24 h-16 sm:h-24 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-float-slow">
          <polygon points="50,10 90,90 10,90" fill="currentColor" className="text-primary" />
          <polygon points="50,30 70,70 30,70" fill="currentColor" className="text-accent" />
        </svg>
      </div>

      <div className="hidden sm:block absolute bottom-32 left-1/3 w-12 sm:w-20 h-12 sm:h-20 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-float">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" className="text-secondary" />
          <circle cx="50" cy="50" r="20" fill="currentColor" className="text-primary" />
          <circle cx="50" cy="50" r="10" fill="currentColor" className="text-accent" />
        </svg>
      </div>

      {/* Additional mobile-specific smaller elements */}
      <div className="sm:hidden absolute top-16 right-8 w-4 h-4 bg-accent/30 rounded-full animate-float" />
      <div className="sm:hidden absolute bottom-16 left-8 w-4 h-4 bg-primary/30 rounded-full animate-float-slow" />
      <div className="sm:hidden absolute top-2/3 right-4 w-6 h-6 bg-secondary/30 transform rotate-45 animate-float" />
    </div>
  )
}