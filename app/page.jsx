import Header from '../components/navigation/Header'
import LenisProvider from '../components/animation/LenisProvider'
import ScrollExperience from '../components/animation/ScrollExperience'
import Hero from '../components/sections/Hero'
import Solutions from '../components/sections/Solutions'
import WhyIQL from '../components/sections/WhyIQL'
import Contact from '../components/sections/Contact'
import Footer from '../components/sections/Footer'
import MobileBar from '../components/navigation/MobileBar'
import DisclaimerGate from '../components/compliance/DisclaimerGate'

export default function Home() {
  return <LenisProvider>
    <main id="top">
      <Header />
      <ScrollExperience />
      <Hero />
      <Solutions />
      <WhyIQL />
      <Contact />
      <Footer />
      <MobileBar />
      <DisclaimerGate />
    </main>
  </LenisProvider>
}
