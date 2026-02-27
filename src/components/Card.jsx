import React from 'react'
import { useNavigate } from 'react-router-dom'

const Card = ({ user }) => {
    const navigate = useNavigate();
    return (
        <div onClick={() => {

            navigate(`/details/${user.id}`)
        }} className="shadow-xl hover:bg-blue-400 cursor-pointer h-20 flex flex-col items-center justify-center">
            <h1 className='font-semibold'>{user.name}</h1>
            <p className='text-sm text-gray-600'>{user.email}</p>
        </div>
    )
}

export default Card