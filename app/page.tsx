import { HeroSection } from "@/components/hero-section"
import { CountdownTimer } from "@/components/countdown-timer"
import { AchievementTimeline } from "@/components/achievement-timeline"
import { SuccessQuotes } from "@/components/success-quotes"
import { FutureSuccess } from "@/components/future-success"
import { FloatingShapes } from "@/components/floating-shapes"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <FloatingShapes />
      <div className="relative z-10">
        <HeroSection />
        <CountdownTimer />
        <AchievementTimeline />
        <SuccessQuotes />
        <FutureSuccess />
      </div>
    </main>
  )
}
