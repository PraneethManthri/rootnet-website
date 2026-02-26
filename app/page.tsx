import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CrisisSection } from "@/components/crisis-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TechnologySection } from "@/components/technology-section"
import { SecuritySection } from "@/components/security-section"
import { ImpactSection } from "@/components/impact-section"
import { ContributorsSection } from "@/components/contributors-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <CrisisSection />
      <HowItWorksSection />
      <TechnologySection />
      <SecuritySection />
      <ImpactSection />
      <ContributorsSection />
      <RoadmapSection />
      <CtaSection />
      <Footer />
    </main>
  )
}
