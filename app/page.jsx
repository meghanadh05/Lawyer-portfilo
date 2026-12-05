import Header from '../components/navigation/Header'
import LenisProvider from '../components/animation/LenisProvider'
import ScrollExperience from '../components/animation/ScrollExperience'
import Hero from '../components/sections/Hero'
import Problem from '../components/sections/Problem'
import Solutions from '../components/sections/Solutions'
import Process from '../components/sections/Process'
import Work from '../components/sections/Work'
import WhyIQL from '../components/sections/WhyIQL'
import Contact from '../components/sections/Contact'
import Footer from '../components/sections/Footer'
import MobileBar from '../components/navigation/MobileBar'

export default function Home() {
  return <LenisProvider>
    <main id="top">
      <Header />
      <ScrollExperience />
      <Hero />
      <Problem />
      <Solutions />
      <Process />
      <Work />
      <WhyIQL />
      <Contact />
      <Footer />
      <MobileBar />
    </main>
  </LenisProvider>
}
