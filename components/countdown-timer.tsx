"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  const graduationDate = new Date("2026-05-30T10:00:00")

  useEffect(() => {
    setMounted(true)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = graduationDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) return null

  return (
    <section className="py-12 sm:py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-balance leading-tight">
          Graduation Countdown
        </h2>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12 text-pretty px-4 sm:px-0">
          The final milestone approaches! Every second brings you closer to your ultimate achievement.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 max-w-4xl mx-auto mb-8 sm:mb-12">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 animate-pulse-glow">
            <CardHeader className="pb-1 sm:pb-2">
              <CardTitle className="text-primary text-sm sm:text-base">Days</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl sm:text-4xl md:text-6xl font-bold text-primary animate-float">{timeLeft.days}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20 animate-pulse-glow">
            <CardHeader className="pb-1 sm:pb-2">
              <CardTitle className="text-secondary text-sm sm:text-base">Hours</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl sm:text-4xl md:text-6xl font-bold text-secondary animate-float-slow">{timeLeft.hours}</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 animate-pulse-glow">
            <CardHeader className="pb-1 sm:pb-2">
              <CardTitle className="text-accent-foreground text-sm sm:text-base">Minutes</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl sm:text-4xl md:text-6xl font-bold text-accent-foreground animate-float">
                {timeLeft.minutes}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 animate-pulse-glow">
            <CardHeader className="pb-1 sm:pb-2">
              <CardTitle className="text-primary text-sm sm:text-base">Seconds</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl sm:text-4xl md:text-6xl font-bold text-primary animate-float-slow">{timeLeft.seconds}</div>
            </CardContent>
          </Card>
        </div>

        <div className="px-4 sm:px-0">
          <div className="bg-gradient-to-r from-primary via-accent to-secondary h-2 rounded-full animate-gradient">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              style={{ width: "87.5%" }}
            ></div>
          </div>
          <p className="mt-4 text-base sm:text-lg font-semibold text-primary">87.5% Complete - You're Almost There! 🎯</p>
        </div>
      </div>
    </section>
  )
}