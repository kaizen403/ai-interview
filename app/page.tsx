import Header from "./components/Header"
import Hero from "./components/Hero"
import Features from "./components/Features"
import KeyBenefits from "./components/KeyBenefits"
import HowItWorks from "./components/HowItWorks"
import Comparison from "./components/Comparison"
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import FAQ from "./components/FAQ"
import FinalCTA from "./components/FinalCTA"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-purple-50">
      <Header />
      <main>
        <Hero />
        <Features />
        <KeyBenefits />
        <HowItWorks />
        <Comparison />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
