import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TrustBar from './components/TrustBar.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Reviews from './components/Reviews.jsx'
import CTA from './components/CTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// Structure intentionally varies from this portfolio's earlier, more
// formulaic Header/Hero/Services/WhyChooseUs/About/Reviews/Gallery/CTA
// pattern: a full-bleed photo Hero leads straight into a stats TrustBar,
// then the shop's family story (About) — with the real shop photo
// featured there instead of a separate Gallery — comes before Services,
// and Reviews is a large pull-quote layout instead of a card grid.
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Reviews />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
