import React from 'react'
import { assets } from '../../assets/assets'

const Companies = () => {
  return (
    <div className='pt-16'>
      <p className='text-gray-500 font-Outfit font-Regular'>Trusted by learners from</p>
      <div className='flex items-center justify-center flex-wrap gap-6 md:gap-16 md:mt-10 mt-5'>
        <img  className='w-20 md:w-28' src={assets.microsoft_logo} alt="" />
        <img  className='w-20 md:w-28' src={assets.walmart_logo} alt="" />
        <img  className='w-20 md:w-28' src={assets.accenture_logo} alt="" />
        <img  className='w-20 md:w-28' src={assets.adobe_logo} alt="" />
        <img  className='w-20 md:w-28' src={assets.paypal_logo} alt="" />
      </div>
    </div>
  )
}

export default Companies