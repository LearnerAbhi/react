import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='sticky top-0 z-50 flex justify-between items-center bg-gray-800 text-white px-6 py-3 shadow-md'>
      
      {/* Logo */}
      <Link className=' hover:text-yellow-400 transition text-xl font-bold cursor-pointer' to="/">
        Abhijeet
      </Link>

      {/* Links */}
      <div className='flex gap-6'>
        <Link className="hover:text-yellow-400 transition" to="/">Home</Link>
        <Link className="hover:text-yellow-400 transition" to="/card">Card</Link>
        <Link className="hover:text-yellow-400 transition" to="/login">Login</Link>
        <Link className="hover:text-yellow-400 transition" to="/contact">Contact</Link>
        <Link className="hover:text-yellow-400 transition" to="/about">About</Link>
      </div>

    </nav>
  )
}

export default Navbar