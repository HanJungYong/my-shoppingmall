import { Navigation } from "@/components/fashion/navigation"
import { HeroSection } from "@/components/fashion/hero-section"
import { BrandStory } from "@/components/fashion/brand-story"
import { CollectionSection } from "@/components/fashion/collection-section"
import { PhilosophySection } from "@/components/fashion/philosophy-section"
import { TeamSection } from "@/components/fashion/team-section"
import { ContactSection } from "@/components/fashion/contact-section"
import { SiteFooter } from "@/components/fashion/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <BrandStory />
      <CollectionSection />
      <PhilosophySection />
      <TeamSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
