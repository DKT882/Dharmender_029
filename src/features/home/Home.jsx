import React from 'react'
import Data from '../../data/Data.js'
import ButtonComp from '../../shared/ButtonComp.jsx'
import { NavLink } from 'react-router-dom'

const Home = () => {
    // console.log(Data['name'])
    return (
        <div className='h-screen flex items-center justify-center' >
            <div className='h-screen flex items-center justify-center flex-col gap-5'>
                <h1 className='text-9xl text-black'>Welcome</h1>
                <p className='text-xl'>Hi, I am {Data["name"]}</p>
                <p className='text-xl'>{Data["shortBio"]}</p>
                <NavLink to='/about'> <ButtonComp title='Know more...'/></NavLink>
            </div>
        </div>
    )
}

export default Home
