import React from 'react'
import Data from '../../data/Data.js'
import SkillCard from './components/SkillCard.jsx'

const About = () => {
  const skills=Data[skills];
  return (
    <div>
      {/* Hero section */}
      <div className=' flex items-center justify-center h-[90vh]'>
        <p className='text-xl w-3xl '>{Data['fullBio']}</p>
      </div>
      <div>
        <SkillCard 
          {skills.map()}
        />
      </div>
    </div>
  )
}

export default About
