import React from 'react'

const SkillCard = ({ title, items }) => {
    return (
        <div className='rounded-3xl border border-slate-200 p-6 w-[500px] shadow-sm bg-white/90 backdrop-blur-sm max-w-sm '>
            <h3 className='text-xl font-semibold text-slate-900 mb-4'>{title}</h3>
            <ul className='space-y-2 text-slate-700'>
                {items.map((skill, index) => (
                    <li key={index} className='rounded-xl bg-slate-50 px-3 py-2'>
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default SkillCard

