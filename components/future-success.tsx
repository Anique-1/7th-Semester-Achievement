"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const futureGoals = [
  { title: "Professional Excellence", icon: "💼", color: "primary", description: "Leading in your chosen field" },
  { title: "Financial Prosperity", icon: "💰", color: "secondary", description: "Achieving financial independence" },
  { title: "Personal Growth", icon: "🌱", color: "accent", description: "Continuous self-improvement" },
  {
    title: "Family & Relationships",
    icon: "👨‍👩‍👧‍👦",
    color: "primary",
    description: "Building meaningful connections",
  },
  {
    title: "Health & Wellness",
    icon: "🏃‍♂️",
    color: "secondary",
    description: "Maintaining physical and mental health",
  },
  { title: "Community Impact", icon: "🌍", color: "accent", description: "Making a positive difference" },
  { title: "Spiritual Growth", icon: "🤲", color: "primary", description: "Strengthening faith and character" },
  { title: "Knowledge & Wisdom", icon: "📚", color: "secondary", description: "Lifelong learning journey" },
  {
    title: "Innovation & Creativity",
    icon: "💡",
    color: "accent",
    description: "Creating solutions and inspiring others",
  },
]

export function FutureSuccess() {
  return (
    <section className="py-12 sm:py-20 px-4 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-12 sm:mb-16">
          <div className="text-4xl sm:text-6xl mb-4 sm:mb-6 animate-float text-foreground">🌟</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent text-balance leading-tight">
            Your Journey to Life Success
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-6 sm:mb-8 text-pretty px-4 sm:px-0">
            Your 7th semester achievement is the foundation for a life filled with purpose, prosperity, and profound
            impact. Every dream is within your reach!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {futureGoals.map((goal, index) => (
            <Card
              key={index}
              className="bg-gradient-to-br from-card to-muted/50 border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:scale-105 animate-pulse-glow cursor-pointer"
            >
              <CardContent className="p-4 sm:p-6 text-center">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 animate-float text-foreground">{goal.icon}</div>
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">{goal.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{goal.description}</p>
                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                  Your Future
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary via-accent to-secondary p-6 sm:p-8 rounded-2xl text-primary-foreground mb-8 sm:mb-12 animate-gradient mx-4 sm:mx-0">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-balance leading-tight">A Life of Purpose, Prosperity & Impact</h3>
          <p className="text-base sm:text-xl mb-4 sm:mb-6 opacity-90 text-pretty">
            Your academic excellence is the cornerstone of a remarkable life ahead. With faith as your guide,
            determination as your strength, and knowledge as your tool, you are destined for extraordinary success in
            every aspect of life.
          </p>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4">
            <div className="bg-white/20 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold">🎯</div>
              <div className="text-xs sm:text-sm">Clear Goals</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold">🚀</div>
              <div className="text-xs sm:text-sm">Unlimited Growth</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold">💎</div>
              <div className="text-xs sm:text-sm">Exceptional Quality</div>
            </div>
            <div className="bg-white/20 rounded-lg p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold">🌟</div>
              <div className="text-xs sm:text-sm">Inspiring Legacy</div>
            </div>
          </div>
        </div>

        <div className="text-center px-4 sm:px-0">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg animate-pulse-glow w-full sm:w-auto"
          >
            Embrace Your Destiny ✨
          </Button>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground text-pretty">
            May Allah grant you success in this life and the hereafter, bless your endeavors with barakah, and make you
            a source of good for yourself, your family, and the entire ummah. Ameen.
          </p>
        </div>
      </div>
    </section>
  )
}