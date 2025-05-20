import { Suspense } from "react"
import { Toaster } from "@/components/ui/toaster"
import Hero from "@/components/hero"
import PhishingExamples from "@/components/phishing-examples"
import SpotThePhish from "@/components/spot-the-phish"
import PhishingTips from "@/components/phishing-tips"
import ContactForm from "@/components/contact-form"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"
import Loading from "@/components/loading"
import ScenarioShowcase from "@/components/scenario-showcase"
import PhishingChannels from "@/components/phishing-channels"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white overflow-hidden">
      <Toaster />
      <Suspense fallback={<Loading />}>
        <Hero />
        <PhishingExamples />
        <PhishingTips />
        <ScenarioShowcase />
        <PhishingChannels />
        <SpotThePhish />

        <section className="phishing-section">
          <h2 className="section-title text-glow-blue">Interactive Learning Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Link href="/phishing-scenarios" className="block">
              <div className="bg-gray-900 hover:bg-gray-850 transition-all duration-300 rounded-lg border border-blue-500/30 p-6 h-full hover:scale-105 hover:border-blue-500/60">
                <h3 className="text-xl font-bold mb-3 text-blue-400">Phishing Scenarios</h3>
                <p className="text-gray-300 mb-4">
                  Explore detailed examples of sophisticated phishing attacks and learn how to identify them.
                </p>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </div>
            </Link>

            <Link href="/test-yourself" className="block">
              <div className="bg-gray-900 hover:bg-gray-850 transition-all duration-300 rounded-lg border border-purple-500/30 p-6 h-full hover:scale-105 hover:border-purple-500/60">
                <h3 className="text-xl font-bold mb-3 text-purple-400">Test Yourself</h3>
                <p className="text-gray-300 mb-4">
                  Challenge your phishing detection skills with interactive quizzes and games.
                </p>
                <Button variant="outline" size="sm">
                  Start Challenge
                </Button>
              </div>
            </Link>

            <Link href="/fake-email-inspector" className="block">
              <div className="bg-gray-900 hover:bg-gray-850 transition-all duration-300 rounded-lg border border-green-500/30 p-6 h-full hover:scale-105 hover:border-green-500/60">
                <h3 className="text-xl font-bold mb-3 text-green-400">Email Inspector</h3>
                <p className="text-gray-300 mb-4">
                  Analyze suspicious emails and URLs to identify technical indicators of phishing.
                </p>
                <Button variant="outline" size="sm">
                  Analyze Now
                </Button>
              </div>
            </Link>
          </div>
        </section>

        <ContactForm />
        <AboutSection />
        <Footer />
      </Suspense>
    </main>
  )
}
