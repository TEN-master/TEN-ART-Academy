import React from 'react'
import Hero from '../Components/About/Hero'
import CardsSection from '../Components/About/Card'
import Hudson from '../Components/About/Hudson'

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
      <Hudson />
    </div>
  )
}

export default About
