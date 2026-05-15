import { HeroSection } from "@/components/wedding/hero-section"
import { WelcomeMessage } from "@/components/wedding/welcome-message"
import { CountdownTimer } from "@/components/wedding/countdown-timer"
import { RSVPForm } from "@/components/wedding/rsvp-form"
import { DrinkSelection } from "@/components/wedding/drink-selection"
import { EventSchedule } from "@/components/wedding/event-schedule"
import { GiftSection } from "@/components/wedding/gift-section"
import { DressCode } from "@/components/wedding/dress-code"
import { ContactSection } from "@/components/wedding/contact-section"
import { Footer } from "@/components/wedding/footer"
import { FloatingActions } from "@/components/wedding/floating-actions"

export default function WeddingPage() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="fixed inset-0 bg-floral-pattern opacity-30 pointer-events-none" />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Welcome Message */}
      <WelcomeMessage />
      
      {/* Countdown */}
      <CountdownTimer />
      
      {/* RSVP & Drinks Section */}
      <section className="py-12 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <RSVPForm />
            <DrinkSelection />
          </div>
        </div>
      </section>
      
      {/* Event Schedule */}
      <EventSchedule />
      
      {/* Dress Code */}
      <DressCode />
      
      {/* Gift Section */}
      <GiftSection />
      
      {/* Contact */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
      
      {/* Floating Actions */}
      <FloatingActions />
    </main>
  )
}
