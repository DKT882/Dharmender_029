import React from 'react'

const ButtonComp = (props) => {
    return (
        <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>{props.title}</button>
    )
}

export default ButtonComp
