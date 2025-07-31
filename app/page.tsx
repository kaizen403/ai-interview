import Header from "./components/Header"
import Hero from "./components/components/Hero"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-purple-50">
      <Header />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  )
}
