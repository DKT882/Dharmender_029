import React from 'react'
import Data from '../../data/Data.js'
import SkillCard from './components/SkillCard.jsx'
import ProjectCard from './components/ProjectCard.jsx'

const About = () => {
  return (
    <div>
      {/* Hero section */}
      <div className=' flex items-center justify-center h-[70vh]'>
        <div className='h-screen flex items-center justify-center flex-col gap-5'>
          <h1 className='text-9xl text-black'>Welcome</h1>
          <p className='text-xl'>Hi, I am {Data["name"]}</p>
          <p className='text-xl w-3xl '>{Data['fullBio']}</p>
        </div>
      </div>


      {/* skills cards section  */}
      <div className='flex justify-center items-center'>
        <div className='flex gap-10'>
          {Data.skills.map((skillGroup, index) => (
            <SkillCard key={index} title={skillGroup.title} items={skillGroup.items} />
          ))}
        </div>
      </div>

      {/* Project Card Section */}
      <div className='px-6 py-12 lg:px-12'>
        <div className='mb-8 text-center'>
          <h2 className='text-4xl font-bold text-slate-900'>Projects</h2>
          <p className='text-slate-600 mt-2'>A few highlights from my work and portfolio.</p>
        </div>
        <div className='flex gap-10 justify-center items-center'>
          {Data.projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              bio={project.bio}
              tags={project.tags}
            />
          ))}
        </div>
      </div>

    </div>
  )
}

export default About
