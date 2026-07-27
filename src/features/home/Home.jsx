import React from 'react'
import Data from '../../data/Data.js'
import { NavLink } from 'react-router-dom'

const Home = () => {
    // console.log(Data['name'])
    return (
        <div className='max-h-screen flex items-center justify-center' >
            <div>
                <h1 className='text-9xl'>Welcome</h1>
                <p className='text-xl'>Hi, I am {Data["name"]}</p>
                <p className='text-xl'>{Data["shortBio"]}</p>
                <NavLink to='/about'> <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Read more about me....</button></NavLink>
            </div>
            <div>
                <img src="https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80" />
            </div>
        </div>
    )
}

export default Home
