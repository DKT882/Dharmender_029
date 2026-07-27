import React from 'react'

const ProjectCard = ({ title, bio, tags }) => {
  return (
    <div className='rounded-3xl border border-slate-200 p-6 shadow-sm bg-white/90 backdrop-blur-sm'>
      <h3 className='text-xl font-semibold text-slate-900 mb-3'>{title}</h3>
      <p className='text-slate-700 mb-4'>{bio}</p>
      <div className='flex flex-wrap gap-2'>
        {tags.map((tag, index) => (
          <span key={tag + index} className='rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700'>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ProjectCard
