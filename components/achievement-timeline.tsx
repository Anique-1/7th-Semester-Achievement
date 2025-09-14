"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const achievements = [
  { semester: 1, title: "Foundation Built", icon: "🏗️", status: "completed" },
  { semester: 2, title: "Knowledge Expanded", icon: "📚", status: "completed" },
  { semester: 3, title: "Skills Developed", icon: "⚡", status: "completed" },
  { semester: 4, title: "Challenges Conquered", icon: "🏔️", status: "completed" },
  { semester: 5, title: "Expertise Gained", icon: "🎯", status: "completed" },
  { semester: 6, title: "Mastery Achieved", icon: "👑", status: "completed" },
  { semester: 7, title: "Excellence Demonstrated", icon: "🌟", status: "current" },
  { semester: 8, title: "Graduation Glory", icon: "🎓", status: "upcoming" },
]

export function AchievementTimeline() {
  return (
    <section className="py-12 sm:py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent text-balance leading-tight">
            Your Journey of Excellence
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground text-pretty px-4 sm:px-0">
            Every semester has been a stepping stone to greatness. Look how far you've come!
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - Hidden on mobile, shown on larger screens */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-accent to-secondary rounded-full"></div>

          <div className="space-y-6 sm:space-y-12">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.semester}
                className={`flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:flex-none`}
              >
                {/* Mobile: Full width card, Desktop: Half width with alternating sides */}
                <div className={`w-full md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                } text-center md:text-inherit`}>
                  <Card
                    className={`
                    ${achievement.status === "completed" ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30" : ""}
                    ${achievement.status === "current" ? "bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30 animate-pulse-glow" : ""}
                    ${achievement.status === "upcoming" ? "bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/30" : ""}
                    transform hover:scale-105 transition-all duration-300
                  `}
                  >
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                        <span className="text-2xl sm:text-3xl animate-float">{achievement.icon}</span>
                        <Badge variant={achievement.status === "current" ? "default" : "secondary"} className="text-xs sm:text-sm">
                          Semester {achievement.semester}
                        </Badge>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold mb-2">{achievement.title}</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">
                        {achievement.status === "completed" && "Successfully completed with dedication and excellence."}
                        {achievement.status === "current" && "Currently excelling and making remarkable progress!"}
                        {achievement.status === "upcoming" && "The final milestone awaits your triumph!"}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline node - Only visible on desktop */}
                <div
                  className={`
                  hidden md:block relative z-10 w-6 h-6 rounded-full border-4 
                  ${achievement.status === "completed" ? "bg-primary border-primary" : ""}
                  ${achievement.status === "current" ? "bg-accent border-accent animate-pulse-glow" : ""}
                  ${achievement.status === "upcoming" ? "bg-secondary border-secondary" : ""}
                `}
                >
                  {achievement.status === "completed" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                    </div>
                  )}
                </div>

                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}