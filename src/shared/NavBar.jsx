import React from 'react'
import { NavLink } from 'react-router-dom'
import Data from '../data/Data.js'

const NavBar = () => {
    return (
        <div className='flex bg-gray-800 text-white justify-around items-center mb-7'>
            <div className="navImage py-2">
                <NavLink to='/'>
                    {Data['name']}
                </NavLink>
            </div>
            <ul className='flex gap-25  text-2xl'>
                <li className='hover:text-green-600 transition-all duration-300 ease-in-out'><NavLink to='/'>Home</NavLink></li>
                <li className='hover:text-green-600 transition-all duration-300 ease-in-out'><NavLink to='/about'>About</NavLink></li>
                <li className='hover:text-red-600 transition-all duration-300 ease-in-out'><NavLink to='/contact'>Contact</NavLink></li>
            </ul>
            <div className="navImage py-2">
                <NavLink to='/'>
                    {Data['tag']}
                </NavLink>
            </div>
        </div>
    )
}

export default NavBar

