import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Clients from './components/Clients'
import Features from './components/Features'
import Services from './components/Services'
import Statistics from './components/Statistics'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Clients />
      <Features />
      <Services />
      <Statistics />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
