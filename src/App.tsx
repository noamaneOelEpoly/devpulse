import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import DashboardPreview from './components/DashboardPreview'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-dark-900 bg-grid">
      <Navbar />
      <Hero />
      <Features />
      <DashboardPreview />
      <Integrations />
      <Pricing />
      <Footer />
    </div>
  )
}

export default App
