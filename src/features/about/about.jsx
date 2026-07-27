import React from 'react'
import Data from '../../data/Data.js'

const About = () => {
  return (
    <div>
      {/* Hero section */}
      <div className=' flex items-center justify-center h-[90vh]'>
        <p className='text-xl w-3xl '>{Data['fullBio']}</p>
      </div>
      <div className='skills-section'></div>
    </div>
  )
}

export default About
