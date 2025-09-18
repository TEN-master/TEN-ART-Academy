import React from 'react'
import Hero from '../Components/About/Hero'
import CardsSection from '../Components/About/Card'

const About = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <Hero />

      {/* Cards Section (scrolls over Hero) */}
      <div className="relative z-20 -mt-40"> 
        {/* -mt pushes cards up so they overlap Hero */}
        <CardsSection />
      </div>
    </div>
  )
}

export default About
