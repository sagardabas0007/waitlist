import React from 'react'
import Join from '../join_waitlist/Join'

const Navbar = () => {
  return (
    <>
      {/* This is for the desktop view */}
      <div className='hidden sm:flex flex-col justify-between h-full my-0'>
        {/* Top navigation links */}
        <div className='text-white flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-10 lg:gap-20 text-lg'>
          <a href="#" className='hover:opacity-80 transition-opacity'>Home</a>
          <a href="#" className='hover:opacity-80 transition-opacity'>About</a>
          <Join />
          <a href="#" className='hover:opacity-80 transition-opacity'>Contact</a>
        </div>
      </div>

      {/* This is for the mobile view */}
      <div className='sm:hidden'>
        <div className='text-white flex justify-center items-center gap-20 py-5'>
          <a href="#" className='font-thin'>Home</a>
          <a href="#" className='font-thin'>About</a>
          <a href="#" className='font-thin'>Contact</a>
        </div>
      </div>
    </>
  )
}

export default Navbar