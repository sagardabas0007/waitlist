import React from 'react'
import Join from '../join_waitlist/Join'

const Navbar = () => {
  return (
    <>
      {/* This is for the desktop view */}
      <div className='hidden sm:block'>
        <div className='text-white flex flex-col'>
          <a href="#">Home</a>
          <a href="#">About</a>
        </div>
        <div><Join /></div>
        <div className='text-white'>
          <a href="#">Contact</a>
        </div>
      </div>

      {/* This is for the mobile view */}
      <div className='sm:hidden'>
              <div className='text-white flex justify-center items-center gap-30 py-5'>
                  <a href="#" className='font-thin'>Home</a>
                  <a href="#" className='font-thin'>About</a>
                  <a href="#" className='font-thin'>Contact</a>
        </div>
      </div>
    </>
  )
}

export default Navbar