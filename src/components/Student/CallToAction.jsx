import React from 'react'
import { assets } from '../../assets/assets'

const CallToAction = () => {
  return (
    <div className='flex flex-col items-center gap-4 pt-10 pb-24 px-8 md:px-0'>
      <h1 className='font-Outfit font-semibold text-[36px] text-[#1F2937]'>Learn anything , anytime and anywhere</h1>
      <p className='font-Outfit text-[14px] text-[#6B7280]'>Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.</p>
      <div className='flex items-center text-medium gap-6 mt-4'>
        <button className='px-10 py-3 font-Outfit rounded-md text-white bg-blue-600'>Get Started</button>
        <button className='flex items-center font-Pangram gap-2'>Learn More <img src={assets.arrow_icon} alt="" /></button>
      </div>
    </div>
  )
}
export default CallToAction