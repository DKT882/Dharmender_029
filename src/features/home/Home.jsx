import React from 'react'
import Data from '../../data/Data.js'

const Home = () => {
    // console.log(Data['name'])
  return (
    <div>
      <h1 className=''>Welcome</h1>
      <p>Hi, I am {Data["name"]}</p>
    </div>
  )
}

export default Home
