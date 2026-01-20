import React from 'react'
import {assets} from '../../assets/assets'
import SearchBar from './SearchBar'

const Hero = () => {
  return (
    <div className='flex flex-col items-center justify-center bg-gradient-to-b from-cyan-100/70
    w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center '>
      <h1 className='text-[48px] leading-[1.2] tracking-tighter relative font-Outfit  font-bold text-gray-800 max-w-3xl mx-auto'>
        Empower your future with courses designed to <span className='text-blue-600'>fit your choice</span><img src={assets.sketch} className='md:block hidden absolute -bottom-7 right-0' alt="" />
      </h1>

      <p className=' text-gray-600 text-[14px] font-Outfit font-SemiBold max-w-xl  mx-auto'>
        we bring together world-class instructors , interactive content and a supportive community to help you achieve your peronal and professional goals.
      </p>

      <SearchBar />
    </div>
  )
}
 
export default Hero