import React from 'react'
import { assets, dummyTestimonial } from '../../assets/assets'

const Testimonials = () => {
  return (
    <div className='pb-14 px-8 md:px-0'>
      <h2 className='text-3xl font-Outfit font-semibold text-gray-800'>Testimonials</h2>
      <p className='mt-3 text-gray-500 font-Outfit text-[18px]'>Hear from our learners as they share their journey of transformation, success, and how our <br />platform has made a difference in their lives</p>
      <div className='grid grid-cols-3 gap-5 mt-14 ml-66 mr-66'>
        {dummyTestimonial.map((item, index) => {
          return (
            <div key={index} className='text-sm text-left border border-gray-500/30 rounded-lg pb-6 bg-white shadow-[0px_4px_15px_0px] shadow-black/5 overflow-hidden'>
              <div className='flex items-center gap-4 px-5 py-4 bg-gray-500/10'>
                <img className='h-12 w-12 rounded-full' src={item.image} alt="" />
                <div>
                  <h1 className='text-lg font-Outfit font-semibold text-gray-800'>{item.name}</h1>
                  <p className='text-gray-800/80 font-Outfit'>{item.role}</p>
                </div>
              </div>
              <div className='p-5 pb-7'>
                <div className='flex gap-0.5'>
                  {[...Array(5)].map((_, index) => {
                    return (
                      <img className='h-5' key={index} src={index < Math.floor(item.rating) ? assets.star : assets.star_blank} alt="" />
                    )
                  })}
                </div>
                <p className='text-gray-500 font-Outfit mt-5'>{item.feedback}</p>
              </div>
              <a href="#" className='text-blue-500 font-Outfit pl-5 underline text-[12px]'>Read more</a>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Testimonials