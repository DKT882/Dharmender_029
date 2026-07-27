import React from 'react'
import Data from '../../data/Data.js'
import { NavLink } from 'react-router-dom'

const Home = () => {
    // console.log(Data['name'])
    return (
        <div className='max-h-screen flex items-center justify-center flex-col' >
            <h1 className='text-9xl'>Welcome</h1>
            <p className='text-xl'>Hi, I am {Data["name"]}</p>
            <p className='text-xl'>{Data["shortBio"]}</p>
            <NavLink to='/about'> <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Read more about me....</button></NavLink>
        </div>
    )
}

export default Home
