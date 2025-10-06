import React from 'react'
import { assets } from '../../assets/assets'

const CallToAction = () => {
  return (
    <div className='flex flex-col items-center gap-4 pt-10 pb-24 px-8 md:px-0'>
      <h1 className='text-2xl font-bold text-gray-800 md:text-4xl'>Learn anything, anytime, anywhere</h1>
      <p></p>
      <div className='flex items-center font-medium gap-6 mt-4'>
        <button className='px-10 py-3 rounded-md text-white 
        bg-blue-600 hover:underline '>Get Started</button>
        <button className='flex items-center gap-2 hover:underline'>Learn more <img src={assets.arrow_icon} alt="arrow_icon" /></button>
      </div>
    </div>
  )
}

export default CallToAction
