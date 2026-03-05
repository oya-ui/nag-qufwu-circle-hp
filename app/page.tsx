import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ActivitiesSection } from "@/components/activities-section"
import { MembersSection } from "@/components/members-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-5xl px-6">
        <HeroSection />
        <AboutSection />
        <ActivitiesSection />
        <MembersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
