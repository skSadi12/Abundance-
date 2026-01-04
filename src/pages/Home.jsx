import React from 'react'
import HeroSection from '../components/HeroSection'
import GlobalExpansion from '../components/GlobalExpansion'
import PropertyManagementSuite from '../components/PropertyManagementSuite'
import ContactCTA from '../components/ContactCTA'

function Home() {
  return (
    <div className='mt-16'>
      <HeroSection/>
      <GlobalExpansion/>
      <PropertyManagementSuite/>
      <ContactCTA/>
    </div>
  )
}

export default Home
