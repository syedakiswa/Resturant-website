'use client'
import React, { useState } from 'react'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='flex justify-between items-center px-6 py-4 md:px-20 shadow-md backdrop-blur-sm sticky top-0 z-50 bg-black/70'>
      {/* Logo */}
      <div className='logo z-50'>
        <img
          className='w-[18vh] hover:scale-105 transition-transform duration-300'
          src='/logo1.png'
          alt='logo'
        />
      </div>

      {/* Desktop Links */}
      <ul className='hidden md:flex gap-6 font-1'>
        {['Home', 'Room', 'Menu', 'About', 'Reservation'].map(item => (
          <li
            key={item}
            className='font-bold text-xl text-white hover:text-amber-500 hover:underline underline-offset-4 transition-all duration-300 ease-in-out cursor-pointer'
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Desktop Right Side */}
      <div className='hidden md:flex items-center gap-4'>
        <button className='bg-white hover:bg-amber-500 hover:text-white text-black font-semibold text-sm px-5 py-2 rounded-full shadow-md transition-all duration-300'>
          Contact Us
        </button>
        <img
          className='w-6 h-6 hover:scale-110 transition-transform duration-300 cursor-pointer'
          src='/search.svg'
          alt='Search'
        />
      </div>

      {/* Mobile Hamburger */}
      <div className='md:hidden z-50'>
        <img
          className='w-7 h-7 cursor-pointer'
          src={menuOpen ? '/close.svg' : '/menu.svg'}
          alt='Menu'
          onClick={() => setMenuOpen(!menuOpen)}
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-3/4 bg-black/90 backdrop-blur-md p-6 transform transition-transform duration-300 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <ul className='flex flex-col gap-6 mt-10 text-white'>
          {['Home', 'Room', 'Menu', 'About', 'Reservation'].map(item => (
            <li
              key={item}
              className='text-lg font-semibold hover:text-amber-500 transition-colors cursor-pointer'
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </li>
          ))}
        </ul>

        <div className='mt-8'>
          <button className='bg-white hover:bg-amber-500 hover:text-white text-black font-semibold text-sm px-5 py-2 rounded-full shadow-md transition-all duration-300'>
            Contact Us
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
