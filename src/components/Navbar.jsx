import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className=" h-20 bg-blue-300 flex justify-between items-center px-4 shadow-xl text-gray-800 font-bold ">
      <div className="">
        UserAPP
      </div>
      <div className='flex gap-5 '>
        <NavLink className={({ isActive }) =>
          isActive
            ? "text-blue-600 font-bold"
            : "text-gray-800 hover:text-blue-500"} to={"/"}>Home</NavLink>
        <NavLink className={({ isActive }) =>
          isActive
            ? "text-blue-600 font-bold"
            : "text-gray-800 hover:text-blue-500"} to={"/about"}>About</NavLink>
        <NavLink className={({ isActive }) =>
          isActive
            ? "text-blue-600 font-bold"
            : "text-gray-800 hover:text-blue-500"} to={"/users"}>Users</NavLink>

      </div>
    </div>
  )
}

export default Navbar