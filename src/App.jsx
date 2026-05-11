import { CtaSection } from './components/CtaSection'
import { DestinationSection } from './components/DestinationSection'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ManpowerSection } from './components/ManpowerSection'
import { PropertySection } from './components/PropertySection'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <ManpowerSection />
        <PropertySection />
        <DestinationSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
