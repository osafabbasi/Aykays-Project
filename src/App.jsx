import React from 'react'
import Hero from './components/Hero'
import  Features  from './components/Features'
import SecBanner from './components/SecBanner'
import InstallApp from './components/InstallApp'
import DonateSection from './components/LastSection'
import Testimonials from './components/Testimonial'
import LastSection from './components/LastSection'

function App() {
  return (
    <>
     <Hero />
     <Features />
     <SecBanner />
     <InstallApp />
     <DonateSection />
     <Testimonials />
     <LastSection />
    </>
  )
}

export default App